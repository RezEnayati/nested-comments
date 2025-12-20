from rest_framework import serializers
from .models import Comment

class CommentSerializer(serializers.ModelSerializer):
    """
    Converts a comment enitity intance to and from json 
    """

    class Meta:
        model = Comment
        fields =  "__all__"

