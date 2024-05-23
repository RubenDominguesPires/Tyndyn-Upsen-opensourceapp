from rest_framework import serializers
from .models import UserLogin

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserLogin
        fields = ['id',"phone_number","facebook_token","apple_id"]
