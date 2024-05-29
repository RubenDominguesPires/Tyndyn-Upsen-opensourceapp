from rest_framework import viewsets
from .models import User
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import User_info,UserLoginSerializer,UserProfileSerializer
from django.contrib.auth import authenticate
import jwt
from rest_framework_simplejwt.tokens import RefreshToken
from django.http import JsonResponse


class LoginView(APIView):
    def post(self, request):
        # Get the login method and details from the request data
        login_method = request.data.get('parameter')
        login_details = request.data.get('detail')

        user = None
        if login_method == 'phone_number':
            user = authenticate(phone_number=login_details)
        elif login_method == 'facebook':
            user = authenticate(facebook_token=login_details)
        
        refresh = RefreshToken.for_user(user)
        jwt_token = str(refresh.access_token)

        response = JsonResponse({"message": "Login successful"})
        print(jwt_token)
        response.set_cookie('jwt', jwt_token, httponly=True)  # Set the JWT token in the response cookies
        return response

class RegisterView(APIView):
    def post(self, request):
        serializer = UserLoginSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ProfileView(APIView):
    def patch(self, request):
        jwt_token = request.COOKIES.get('jwt')  # Assuming the JWT token is stored in a cookie named 'jwt'

        if not jwt_token:
            return Response({"error": "JWT token not provided"}, status=status.HTTP_401_UNAUTHORIZED)

        try:
            token = RefreshToken(jwt_token)
            payload = token.payload
            user_id = payload['user_id']
            user = User.objects.get(pk=user_id)
        except jwt.ExpiredSignatureError:
            return Response({"error": "JWT token has expired"}, status=status.HTTP_401_UNAUTHORIZED)
        except (jwt.DecodeError, User.DoesNotExist):
            return Response({"error": "Invalid JWT token"}, status=status.HTTP_401_UNAUTHORIZED)

        serializer = UserProfileSerializer(user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = User_info