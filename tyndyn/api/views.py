from rest_framework import viewsets
from .models import UserLogin
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import UserSerializer
from rest_framework_simplejwt.tokens import AccessToken
from django.contrib.auth import authenticate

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
        
        # If user is authenticated, generate JWT token
        if user is not None:
            token = AccessToken.for_user(user)
            return Response({'token': str(token)}, status=status.HTTP_200_OK)
        else:
            return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

class RegisterView(APIView):
    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            existing_user = UserLogin.objects.filter(username=request.data.get('phone_number')).first()
            if not existing_user:            
                serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

class UserViewSet(viewsets.ModelViewSet):
    queryset = UserLogin.objects.all()
    serializer_class = UserSerializer