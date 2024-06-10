from rest_framework import serializers
from .models import User , UserPreference,Item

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


class ProfileSavingSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'dob', 'gender', 'location', 'bio', 'profile_pic',"notifications","show_gender","mode"]


class ItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = Item
        fields = ['id', 'category', 'name']

class UserPreferenceSerializer(serializers.ModelSerializer):
    preference = ItemSerializer()

    class Meta:
        model = UserPreference
        fields = ['user', 'preference']

class MultipleUserPreferencesSerializer(serializers.Serializer):
    preferences = serializers.ListField(child=serializers.PrimaryKeyRelatedField(queryset=Item.objects.all()))

    def create(self, validated_data):
        user = self.context['user']
        preferences = validated_data['preferences']
        user_preferences = []

        for preference in preferences:
            user_preference, created = UserPreference.objects.get_or_create(
                user=user, preference=preference
            )
            print(created)
            user_preferences.append(user_preference)

        return user_preferences