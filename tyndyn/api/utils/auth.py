from rest_framework_simplejwt.tokens import AccessToken
from datetime import datetime, timedelta
from django.utils.timezone import make_aware, utc

def generate_token(user_id):
    token_lifetime = timedelta(days=1)  # Token expiration time
    now = make_aware(datetime.now(), utc)  # Get current time in UTC
    token = AccessToken.for_user(user_id)
    token.set_exp(now + token_lifetime)
    return str(token)
