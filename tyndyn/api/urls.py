from django.urls import path,include
from rest_framework.routers import DefaultRouter
from .views import RegisterView,UserViewSet

router = DefaultRouter()
router.register(r'users', UserViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path("users/",RegisterView.as_view(),name="register")
]
