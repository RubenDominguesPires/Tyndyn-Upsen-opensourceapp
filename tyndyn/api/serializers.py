from rest_framework import serializers
from .models import User

class User_info(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id',"phone_number","facebook_token","apple_id" ,'username', 'dob', 'gender', 'location', 'bio', 'profile_pic']
    def create(self, validated_data):
        for key, value in validated_data.items():
            if value == '':
                validated_data[key] = None
        return super().create(validated_data)

class UserLoginSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id',"phone_number","facebook_token","apple_id"]

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'dob', 'gender', 'location', 'bio', 'profile_pic']


