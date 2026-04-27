from django.db import models
from django.conf import settings

class Amenity(models.Model):
    name = models.CharField(max_length=100, unique=True)
    icon = models.CharField(max_length=50, blank=True, help_text="FontAwesome or Lucide icon name")

    def __str__(self):
        return self.name

    class Meta:
        verbose_name_plural = "Amenities"

class Hostel(models.Model):
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name='hostels',
        limit_choices_to={'role': 'owner'}
    )
    name = models.CharField(max_length=255)
    address = models.TextField()
    description = models.TextField(blank=True)
    amenities = models.ManyToManyField(Amenity, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class HostelImage(models.Model):
    hostel = models.ForeignKey(Hostel, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='hostels/')
    is_primary = models.BooleanField(default=False)

    def __str__(self):
        return f"Image for {self.hostel.name}"

class Room(models.Model):
    ROOM_TYPES = (
        ('AC', 'Air Conditioned'),
        ('NON_AC', 'Non-Air Conditioned'),
    )
    hostel = models.ForeignKey(Hostel, on_delete=models.CASCADE, related_name='rooms')
    room_number = models.CharField(max_length=20)
    floor = models.IntegerField(default=0)
    room_type = models.CharField(max_length=10, choices=ROOM_TYPES, default='NON_AC')
    capacity = models.PositiveIntegerField(help_text="Number of beds in this room")
    price_per_bed = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"Room {self.room_number} - {self.hostel.name}"

    def save(self, *args, **kwargs):
        is_new = self.pk is None
        super().save(*args, **kwargs)
        if is_new:
            # Auto-generate beds based on capacity
            for i in range(1, self.capacity + 1):
                Bed.objects.create(
                    room=self,
                    bed_number=f"{self.room_number}-{i}"
                )

class Bed(models.Model):
    STATUS_CHOICES = (
        ('vacant', 'Vacant'),
        ('occupied', 'Occupied'),
        ('reserved', 'Reserved'),
        ('maintenance', 'Maintenance'),
    )
    room = models.ForeignKey(Room, on_delete=models.CASCADE, related_name='beds')
    bed_number = models.CharField(max_length=20)
    status = models.CharField(max_length=15, choices=STATUS_CHOICES, default='vacant')

    def __str__(self):
        return f"Bed {self.bed_number} ({self.room.hostel.name})"
