from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CommentViewSet

router = DefaultRouter()
router.register(r'comments', CommentViewSet) #router auto generates URLs from the viewset

urlpatterns = [
    path('api/', include(router.urls)),
    path('', include(router.urls)) #add all the generated urls
]

