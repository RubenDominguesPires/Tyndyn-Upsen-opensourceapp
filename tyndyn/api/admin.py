from django.contrib import admin
from .models import Categories,Item,UserPreference,User,UserCountries

admin.site.register(Categories)
admin.site.register(Item)
admin.site.register(UserPreference)
admin.site.register(User)
admin.site.register(UserCountries)
