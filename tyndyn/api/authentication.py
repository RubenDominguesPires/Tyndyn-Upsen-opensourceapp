from rest_framework_jwt.authentication import BaseJSONWebTokenAuthentication

class JWTAuthentication(BaseJSONWebTokenAuthentication):
    def authenticate(self, request):
        auth_data = super().authenticate(request)
        if auth_data is None:
            return None
        user, token = auth_data
        return user, token
