from rest_framework.views import APIView
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework import status
from .serializers import ImageSerializer
from api.authenticate import Auth
from api.models import Image

class ImageUploadView(APIView):
    parser_classes = (MultiPartParser, FormParser)
    serializer_class = ImageSerializer
    def get(self, request, user_id=9):
        if user_id:
            images = Image.objects.filter(user_id=user_id)
        else:
            images = Image.objects.all()

        serializer = ImageSerializer(images, many=True)

        image_data_list = []
        for image in serializer.data:
            image_data_list.append({
                'image_url': request.build_absolute_uri(image['image'])
            })

        return Response(image_data_list, status=status.HTTP_200_OK)


    def post(self, request, *args, **kwargs):
        auth = Auth()
        user = auth._get_user(request) 
        serializer = self.serializer_class(data=request.data, context={'user': user})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
