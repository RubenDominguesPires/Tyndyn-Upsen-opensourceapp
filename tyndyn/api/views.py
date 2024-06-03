from rest_framework import viewsets
from .models import User
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import User_info,UserLoginSerializer,UserProfileSerializer
import jwt
import datetime
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from rest_framework.permissions import IsAuthenticated



class GetPhoneNumberView(APIView):
    def get(self, request):
        try:
            token = request.COOKIES.get('jwt')
            if not token:
                return Response({"error": "Refresh token is required"}, status=status.HTTP_400_BAD_REQUEST)
            
            try:
                payload = jwt.decode(token,"secret",algorithms=["HS256"])
            except jwt.ExpiredSignatureError:
                return Response({"error": "Invalid token format"}, status=status.HTTP_400_BAD_REQUEST)
            print("Decoded token:", token)
            user = payload["id"]
            # Here you would typically retrieve the phone number from the user object
            
            return Response({"phone_number": user}, status=status.HTTP_200_OK)

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)



class LoginView(APIView):
    def post(self, request):
        # Get the login method and details from the request data
        login_method = request.data.get('parameter')
        login_details = request.data.get('detail')
        print(login_method, login_details)
        user = None
        if login_method == 'phone_number':
            user = get_object_or_404(User, phone_number=login_details)
        elif login_method == 'facebook':
            user = get_object_or_404(User, facebook_token=login_details)
        elif login_method == "apple_id":
            user = get_object_or_404(User, apple_id = login_details)
        
        if user == None:
            return JsonResponse({"message": "Authentication failed"}, status=401)
        else:
            payload = {
                "id" : user.id,
                "exp": datetime.datetime.utcnow() + datetime.timedelta(minutes=60),
                "iat": datetime.datetime.utcnow()
            }
            jwt_token = jwt.encode(payload,"secret",algorithm = "HS256")
            response = JsonResponse({"message": "Login successful"}, status= 201)
            response.set_cookie(key ='jwt',value = jwt_token, httponly=True)
            return response
            

class RegisterView(APIView):
    def post(self, request):
        serializer = UserLoginSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ProfileView(APIView):
    def get(self, request):
        try:
            token = request.COOKIES.get('jwt')
            if not token:
                return Response({"error": "Refresh token is required"}, status=status.HTTP_400_BAD_REQUEST)
            
            try:
                payload = jwt.decode(token,"secret",algorithms=["HS256"])
            except jwt.ExpiredSignatureError:
                return Response({"error": "Invalid token format"}, status=status.HTTP_400_BAD_REQUEST)
            print("Decoded token:", token)
            user_id = payload["id"]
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