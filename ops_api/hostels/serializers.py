from rest_framework import serializers
from .models import Amenity, Hostel, HostelImage, Room, Bed

class AmenitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Amenity
        fields = ['id', 'name', 'icon']

class HostelImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = HostelImage
        fields = ['id', 'image', 'is_primary']

class BedSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bed
        fields = ['id', 'bed_number', 'status']

class RoomSerializer(serializers.ModelSerializer):
    beds = BedSerializer(many=True, read_only=True)
    
    class Meta:
        model = Room
        fields = ['id', 'hostel', 'room_number', 'floor', 'room_type', 'capacity', 'price_per_bed', 'beds']

class HostelSerializer(serializers.ModelSerializer):
    images = HostelImageSerializer(many=True, read_only=True)
    amenities_detail = AmenitySerializer(source='amenities', many=True, read_only=True)
    room_count = serializers.IntegerField(source='rooms.count', read_only=True)

    class Meta:
        model = Hostel
        fields = ['id', 'owner', 'name', 'address', 'description', 'amenities', 'amenities_detail', 'images', 'room_count', 'created_at']
        read_only_fields = ['owner']
