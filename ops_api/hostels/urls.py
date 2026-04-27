from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AmenityViewSet, HostelViewSet, RoomViewSet

router = DefaultRouter()
router.register(r'amenities', AmenityViewSet)
router.register(r'my-hostels', HostelViewSet, basename='hostel')
router.register(r'my-rooms', RoomViewSet, basename='room')

urlpatterns = [
    path('', include(router.urls)),
]
