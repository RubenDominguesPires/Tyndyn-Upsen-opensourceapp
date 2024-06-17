from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RegisterView, ProfileView,UserViewSet,LoginView
from .hobbies_views import UserPreferenceViewSet,UserPreferenceSaving
from .views import UserLogout
from .countries_view import UserCountriesViewSet,UserCountriesSaving

# Define the router for the UserViewSet
router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'users_preferences', UserPreferenceViewSet, basename='user-preferences')
router.register(r"User_countries",UserCountriesViewSet)


# Define URL patterns
urlpatterns = [
    path('', include(router.urls)),
    # USER 
    path("register/", RegisterView.as_view(), name="register"),
    path("login/",LoginView.as_view(),name = "Login"),
    path("logout/",UserLogout.as_view(),name="logout"),
    # Profile
    path("profile/",ProfileView.as_view(),name="Profile"),
    path("countries/",UserCountriesSaving.as_view(),name="countries"),
    # Preferences
    path("preference/",UserPreferenceSaving.as_view(),name="preference")
]
