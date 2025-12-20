from django.shortcuts import render
from rest_framework import viewsets
from .models import Comment
from .serializers import CommentSerializer

class CommentViewSet(viewsets.ModelViewSet):
    """
    Endpoint for Comment CRUD operations, viewset gives us CRUD + patch automatically
    """
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer


