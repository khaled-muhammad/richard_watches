from rest_framework import viewsets, filters
from rest_framework.permissions import AllowAny
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Collection, Watch
from .serializers import (
    CollectionListSerializer, CollectionDetailSerializer,
    WatchListSerializer, WatchDetailSerializer
)


class CollectionViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for watch collections.
    
    list: Get all collections
    retrieve: Get a single collection with its watches
    """
    queryset = Collection.objects.all()
    permission_classes = [AllowAny]
    lookup_field = 'slug'
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return CollectionDetailSerializer
        return CollectionListSerializer


class WatchViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for watches.
    
    list: Get all watches (with filtering and search)
    retrieve: Get a single watch with full details
    """
    queryset = Watch.objects.select_related('collection', 'specs').all()
    permission_classes = [AllowAny]
    lookup_field = 'slug'
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'model_number', 'description']
    ordering_fields = ['price', 'created_at', 'name']
    ordering = ['-created_at']
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return WatchDetailSerializer
        return WatchListSerializer
    
    @action(detail=False, methods=['get'])
    def filter_options(self, request):
        """
        Returns available filter options based on existing watches.
        """
        # Get distinct materials with display names
        materials_in_db = Watch.objects.values_list('material_type', flat=True).distinct()
        materials = [
            {'value': m[0], 'name': m[1], 'class': self._get_material_class(m[0])}
            for m in Watch.MATERIAL_CHOICES if m[0] in materials_in_db
        ]
        
        # Get distinct sizes sorted
        sizes = list(Watch.objects.values_list('case_size', flat=True).distinct().order_by('case_size'))
        
        # Get distinct function counts
        functions = list(Watch.objects.values_list('functions_count', flat=True).distinct().order_by('functions_count'))
        
        return Response({
            'materials': materials,
            'sizes': sizes,
            'functions': functions
        })
    
    def _get_material_class(self, material_value):
        """Map material types to CSS classes"""
        class_map = {
            'red-gold': 'red-gold',
            'titanium': 'bg-secondary',
            'carbon': 'bg-dark',
            'platinum': 'bg-info',
            'ceramic': 'bg-primary',
            'stainless-steel': 'bg-light',
        }
        return class_map.get(material_value, 'bg-secondary')
    
    def get_queryset(self):
        queryset = super().get_queryset()
        
        # Filter by collection
        collection_slug = self.request.query_params.get('collection')
        if collection_slug:
            queryset = queryset.filter(collection__slug=collection_slug)
        
        # Filter by in_stock
        in_stock = self.request.query_params.get('in_stock')
        if in_stock is not None:
            queryset = queryset.filter(in_stock=in_stock.lower() == 'true')
        
        # Filter by price range
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)
        
        # Filter by material type
        material = self.request.query_params.get('material')
        if material:
            queryset = queryset.filter(material_type=material)
        
        # Filter by case size
        size = self.request.query_params.get('size')
        if size:
            queryset = queryset.filter(case_size=size)
        
        # Filter by functions count
        functions = self.request.query_params.get('functions')
        if functions:
            queryset = queryset.filter(functions_count=functions)
        
        return queryset
