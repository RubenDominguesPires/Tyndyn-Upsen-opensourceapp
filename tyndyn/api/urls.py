from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RegisterView, ProfileView,UserViewSet,LoginView
from .hobbies_views import UserPreferenceViewSet,UserPreferenceSaving
from .views import UserLogout

# Define the router for the UserViewSet
router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'user_preferences', UserPreferenceViewSet, basename='user-preferences')


# Define URL patterns
urlpatterns = [
    path('', include(router.urls)),
    path("register/", RegisterView.as_view(), name="register"),
    path("login/",LoginView.as_view(),name = "Login"),
    path("profile/",ProfileView.as_view(),name="Profile"),
    path("logout/",UserLogout.as_view(),name="logout"),
    path("save_preference/",UserPreferenceSaving.as_view(),name="preference")
]
