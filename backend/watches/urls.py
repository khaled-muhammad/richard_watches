from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CollectionViewSet, WatchViewSet

router = DefaultRouter()
router.register(r'collections', CollectionViewSet, basename='collection')
router.register(r'watches', WatchViewSet, basename='watch')

urlpatterns = [
    path('', include(router.urls)),
]
