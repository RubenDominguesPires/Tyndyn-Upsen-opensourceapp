from rest_framework import viewsets
from .models import User,UserPreference,Item
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import User_info,UserLoginSerializer,UserProfileSerializer,UserPrefer
import jwt
import datetime
from django.http import JsonResponse
from django.shortcuts import get_object_or_404


def authenticate(request):
    try:
        token = request.COOKIES.get('jwt')
        if not token:
            raise ValueError("Refresh token is required")
        
        payload = jwt.decode(token, "secret", algorithms=["HS256"])
        return payload
    except jwt.ExpiredSignatureError:
        raise ValueError("Invalid token format")
    except jwt.ExpiredSignatureError:
        raise ValueError("JWT token has expired")
    except (jwt.DecodeError, User.DoesNotExist):
        raise ValueError("Invalid JWT token")


def handle_login_or_register(login_method, login_details):
    user = None
    if login_method == 'phone_number':
        user = get_object_or_404(User, phone_number=login_details)
    elif login_method == 'facebook':
        user = get_object_or_404(User, facebook_token=login_details)
    elif login_method == "apple_id":
        user = get_object_or_404(User, apple_id=login_details)
    
    if user is None:
        return Response({"message": "Authentication failed"}, status=status.HTTP_401_UNAUTHORIZED)
    else:
        payload = {
            "id": user.id,
            "exp": datetime.datetime.utcnow() + datetime.timedelta(minutes=60),
            "iat": datetime.datetime.utcnow()
        }
        jwt_token = jwt.encode(payload, "secret", algorithm="HS256")
        response_data = {"message": "Login successful"}
        response = Response(response_data, status=status.HTTP_201_CREATED)
        response.set_cookie(key='jwt', value=jwt_token, httponly=True)
        return response

class LoginView(APIView):
    def post(self, request):
        login_method = request.data.get('parameter')
        login_details = request.data.get('detail')
        response = handle_login_or_register(login_method, login_details)
        return response

class RegisterView(APIView):
    def post(self, request):
        serializer = UserLoginSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        if 'phone_number' in serializer.errors and \
                'user with this phone number already exists.' in serializer.errors['phone_number']:
            return handle_login_or_register(login_method="phone_number",
                                            login_details=request.data.get("phone_number"))
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ProfileView(APIView):
    def _get_user(self, request):
        try:
            payload = authenticate(request)
            user_id = payload["id"]
            return User.objects.get(pk=user_id)
        except ValueError as e:
            return None

    def _handle_post_request(self, request):
        user = self._get_user(request)
        if not user:
            return Response({"error": "Authentication failed"}, status=status.HTTP_400_BAD_REQUEST)

        serializer = UserProfileSerializer(user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def post(self, request):
        return self._handle_post_request(request)

    def get(self, request):
        user = self._get_user(request)
        if not user:
            return Response({"error": "Authentication failed"}, status=status.HTTP_400_BAD_REQUEST)

        serializer = UserProfileSerializer(user)
        return Response(serializer.data)



class UserLogout(APIView):
    def post(self,request):
        response = Response()
        response.delete_cookie("jwt")
        response.data = {
            "message": "Successfully Loged out"
        }
        return response

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = User_info


class UserPreferenceViewSet(viewsets.ModelViewSet):
    queryset = UserPreference.objects.all()
    serializer_class = UserPrefer