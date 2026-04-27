from django.test import TestCase, Client
from django.urls import reverse
from .models import User

class UserOTPTST(TestCase):
    def setUp(self):
        self.client = Client()
        self.request_otp_url = '/api/users/request-otp/'

    def test_request_otp_success(self):
        data = {
            "email": "test@example.com",
            "role": "tenant"
        }
        response = self.client.post(self.request_otp_url, data, content_type='application/json')
        self.assertEqual(response.status_code, 200)
        self.assertTrue(User.objects.filter(email="test@example.com").exists())
        user = User.objects.get(email="test@example.com")
        self.assertIsNotNone(user.otp)
