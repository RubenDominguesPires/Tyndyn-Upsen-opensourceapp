from rest_framework import viewsets
from .models import UserCountries
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .authenticate import Auth
from .serializers import UserCountriesSerializer

class UserCountriesSaving(APIView):
    def post(self,request):
        auth = Auth()
        user = auth._get_user(request) 

class UserCountriesViewSet(viewsets.ModelViewSet):
    queryset = UserCountries.objects.all()
    serializer_class = UserCountriesSerializer