from django.db import models

# Create your models here.

class Comment(models.Model):
    """
    Represents a comment entity.
    """
    commentId = models.IntegerField(default=0)
    author = models.CharField(max_length=100)
    parent = models.IntegerField(blank= True, default=0)
    text = models.TextField()
    date = models.DateTimeField()
    likes = models.IntegerField(default=0)
    image = models.URLField(blank=True, default='')

class SortMode(models.Model):
    mode = models.CharField(max_length=50)


