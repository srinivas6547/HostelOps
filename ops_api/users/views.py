import random
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.core.mail import send_mail
from .models import User
from .serializers import RequestOTPSerializer, VerifyOTPSerializer, RegisterFinalSerializer, MyTokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

class RequestOTPView(APIView):
    def post(self, request):
        serializer = RequestOTPSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            role = serializer.validated_data['role']
            otp = str(random.randint(100000, 999999))
            
            user, created = User.objects.get_or_create(
                email=email, 
                defaults={'username': email, 'role': role}
            )
            user.otp = otp
            user.save()
            
            send_mail(
                'Your HostelOps Verification Code',
                f'Your OTP is: {otp}',
                'noreply@hostelops.com',
                [email],
                fail_silently=False,
            )
            
            return Response({"message": "OTP sent to your email."}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class VerifyOTPView(APIView):
    def post(self, request):
        serializer = VerifyOTPSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            otp = serializer.validated_data['otp']
            
            try:
                user = User.objects.get(email=email, otp=otp)
                user.is_email_verified = True
                user.otp = None  # Clear OTP after verification
                user.save()
                return Response({"message": "Email verified successfully. Proceed to set password."}, status=status.HTTP_200_OK)
            except User.DoesNotExist:
                return Response({"error": "Invalid OTP or Email."}, status=status.HTTP_400_BAD_REQUEST)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class RegisterFinalView(APIView):
    def post(self, request):
        serializer = RegisterFinalSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            try:
                user = User.objects.get(email=email, is_email_verified=True)
                user.set_password(serializer.validated_data['password'])
                user.first_name = serializer.validated_data['first_name']
                user.last_name = serializer.validated_data['last_name']
                user.phone_number = serializer.validated_data['phone_number']
                user.save()
                return Response({"message": "Registration complete. You can now login."}, status=status.HTTP_200_OK)
            except User.DoesNotExist:
                return Response({"error": "Email not verified or user not found."}, status=status.HTTP_400_BAD_REQUEST)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
