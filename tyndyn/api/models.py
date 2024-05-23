from django.db import models

class UserLogin(models.Model):
    phone_number = models.CharField(max_length=15, blank=True,null=True)
    facebook_token = models.CharField(max_length=250,blank=True,null=True)
    apple_id = models.CharField(max_length=250,blank=True,null=True)

    
class UserProfile(models.Model):
    user_login = models.OneToOneField(UserLogin, on_delete=models.CASCADE, related_name='profile')
    name = models.CharField(max_length=150)
    dob = models.CharField(max_length=15)
