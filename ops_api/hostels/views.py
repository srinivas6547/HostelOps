from rest_framework import viewsets, permissions
from .models import Amenity, Hostel, Room, Bed
from .serializers import (
    AmenitySerializer, HostelSerializer, RoomSerializer, BedSerializer
)

class IsOwner(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        # For Hostel object, the owner is obj.owner
        if hasattr(obj, 'owner'):
            return obj.owner == request.user
        # For Room object, the owner is obj.hostel.owner
        if hasattr(obj, 'hostel'):
            return obj.hostel.owner == request.user
        return False

class AmenityViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Amenity.objects.all()
    serializer_class = AmenitySerializer
    permission_classes = [permissions.AllowAny]

class HostelViewSet(viewsets.ModelViewSet):
    serializer_class = HostelSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]

    def get_queryset(self):
        # Owners only see their own hostels
        return Hostel.objects.filter(owner=self.user_is_owner())

    def user_is_owner(self):
        return self.request.user

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

from rest_framework.decorators import action
from rest_framework.response import Response

class RoomViewSet(viewsets.ModelViewSet):
    serializer_class = RoomSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]

    def get_queryset(self):
        return Room.objects.filter(hostel__owner=self.request.user)

    @action(detail=False, methods=['post'], url_path='bulk-create')
    def bulk_create(self, request):
        rooms_data = request.data.get('rooms', [])
        if not rooms_data:
            return Response({"error": "No rooms data provided"}, status=400)
        
        created_rooms = []
        for room_data in rooms_data:
            serializer = self.get_serializer(data=room_data)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            created_rooms.append(serializer.data)
            
        return Response(created_rooms, status=201)
