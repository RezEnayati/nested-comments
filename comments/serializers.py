from rest_framework import serializers
from .models import Comment, SortMode

class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields =  "__all__"

class SortModeSerializer(serializers.ModelSerializer):
    class Meta:
        model = SortMode
        fields = "__all__"