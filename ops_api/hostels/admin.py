from django.contrib import admin
from .models import Amenity, Hostel, HostelImage, Room, Bed

class HostelImageInline(admin.TabularInline):
    model = HostelImage
    extra = 1

class RoomInline(admin.TabularInline):
    model = Room
    extra = 1

@admin.register(Amenity)
class AmenityAdmin(admin.ModelAdmin):
    list_display = ('name', 'icon')
    search_fields = ('name',)

@admin.register(Hostel)
class HostelAdmin(admin.ModelAdmin):
    list_display = ('name', 'owner', 'created_at')
    list_filter = ('owner', 'created_at')
    search_fields = ('name', 'address')
    inlines = [HostelImageInline, RoomInline]

class BedInline(admin.TabularInline):
    model = Bed
    extra = 0
    readonly_fields = ('bed_number',)

@admin.register(Room)
class RoomAdmin(admin.ModelAdmin):
    list_display = ('room_number', 'hostel', 'room_type', 'capacity', 'price_per_bed')
    list_filter = ('room_type', 'hostel')
    search_fields = ('room_number', 'hostel__name')
    inlines = [BedInline]

@admin.register(Bed)
class BedAdmin(admin.ModelAdmin):
    list_display = ('bed_number', 'room', 'status')
    list_filter = ('status', 'room__hostel')
    search_fields = ('bed_number', 'room__room_number', 'room__hostel__name')
