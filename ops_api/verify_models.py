import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model
from hostels.models import Hostel, Room, Bed

User = get_user_model()

def verify():
    # 1. Create an owner
    owner, created = User.objects.get_or_create(
        username='testowner', 
        defaults={'email': 'owner@example.com', 'role': 'owner'}
    )
    if created:
        owner.set_password('password123')
        owner.save()
        print(f"Created owner: {owner}")
    else:
        print(f"Using existing owner: {owner}")

    # 2. Create a Hostel
    hostel, created = Hostel.objects.get_or_create(
        owner=owner,
        name="Sunset Villa",
        defaults={'address': "123 Beach Road"}
    )
    print(f"Hostel: {hostel}")

    # 3. Create a Room with capacity 4
    room_number = "101"
    room, created = Room.objects.get_or_create(
        hostel=hostel,
        room_number=room_number,
        defaults={'capacity': 4, 'price_per_bed': 500.00, 'floor': 1}
    )
    
    if created:
        print(f"Created Room {room_number} with capacity {room.capacity}")
    else:
        print(f"Room {room_number} already exists")

    # 4. Check if beds were auto-generated
    beds = Bed.objects.filter(room=room)
    print(f"Total beds found for Room {room_number}: {beds.count()}")
    for bed in beds:
        print(f" - {bed.bed_number} (Status: {bed.status})")

    if beds.count() == 4:
        print("\nSUCCESS: Bed auto-generation logic is working!")
    else:
        print(f"\nFAILURE: Expected 4 beds, but found {beds.count()}.")

if __name__ == "__main__":
    verify()
