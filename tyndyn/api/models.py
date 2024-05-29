from django.db import models
from django.contrib.auth.models import AbstractUser
from django.core.exceptions import ValidationError

class User(AbstractUser):
    phone_number = models.CharField(max_length=50, blank=True, null=True, unique=True)
    facebook_token = models.CharField(max_length=250, blank=True, null=True, unique=True)
    apple_id = models.CharField(max_length=250, blank=True, null=True, unique=True)
    username = models.CharField(max_length=250,null = True)
    dob = models.DateField(null=True)
    gender = models.CharField(max_length=100, null=True)
    location = models.CharField(max_length=250, blank=True, null=True)
    bio = models.CharField(max_length=350, blank=True, null=True)
    profile_pic = models.ImageField(upload_to='profile_pics/', blank=True, null=True)

    def clean(self):
        if self.phone_number and (self.facebook_token or self.apple_id):
            raise ValidationError("Only one of phone_number, facebook_token, or apple_id can be set.")
        if self.facebook_token and (self.phone_number or self.apple_id):
            raise ValidationError("Only one of phone_number, facebook_token, or apple_id can be set.")
        if self.apple_id and (self.phone_number or self.facebook_token):
            raise ValidationError("Only one of phone_number, facebook_token, or apple_id can be set.")
        
    
    groups = models.ManyToManyField('auth.Group', related_name='+')
    user_permissions = models.ManyToManyField('auth.Permission', related_name='+')


class Hobby(models.Model):
    name = models.CharField(max_length=200)

class UserHobby(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="hobbies")
    hobby = models.ForeignKey(Hobby, on_delete=models.CASCADE, related_name="users")

class Match(models.Model):
    user1 = models.ForeignKey(User, on_delete=models.CASCADE, related_name="matches_as_user1")
    user2 = models.ForeignKey(User, on_delete=models.CASCADE, related_name="matches_as_user2")
    matched_at = models.DateTimeField(auto_now_add=True)

class Message(models.Model):
    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name="sent_messages")
    recipient = models.ForeignKey(User, on_delete=models.CASCADE, related_name="received_messages")
    content = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)
