from django.shortcuts import render
from rest_framework import viewsets
from .models import Comment, SortMode
from .serializers import CommentSerializer, SortModeSerializer
from rest_framework.filters import OrderingFilter

class CommentViewSet(viewsets.ModelViewSet):

    filter_backends = [OrderingFilter]
    ordering_fields = ['likes', 'id', 'date']
    ordering = '-date'

    queryset = Comment.objects.all()
    serializer_class = CommentSerializer

class SortModeViewSet(viewsets.ModelViewSet):
    queryset = SortMode.objects.all()
    serializer_class = SortModeSerializer


