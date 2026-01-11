from rest_framework import serializers
from .models import Collection, Watch, WatchSpec


class WatchSpecSerializer(serializers.ModelSerializer):
    class Meta:
        model = WatchSpec
        fields = ['case_material', 'diameter', 'movement', 'power_reserve', 'water_resistance', 'crystal', 'strap']


class WatchListSerializer(serializers.ModelSerializer):
    """Serializer for watch list view (less detail)"""
    collection_name = serializers.CharField(source='collection.name', read_only=True)
    
    class Meta:
        model = Watch
        fields = [
            'id', 'slug', 'name', 'model_number', 'price', 
            'limited_to', 'base_color', 'image', 'in_stock',
            'collection_name', 'material_type', 'case_size', 'functions_count'
        ]


class WatchDetailSerializer(serializers.ModelSerializer):
    """Serializer for watch detail view (full detail)"""
    specs = WatchSpecSerializer(read_only=True)
    collection_name = serializers.CharField(source='collection.name', read_only=True)
    
    class Meta:
        model = Watch
        fields = [
            'id', 'slug', 'name', 'model_number', 'description',
            'price', 'limited_to', 'base_color', 'image', 'image_alt',
            'in_stock', 'stock_quantity', 'collection', 'collection_name',
            'material_type', 'case_size', 'functions_count',
            'specs', 'created_at'
        ]


class CollectionListSerializer(serializers.ModelSerializer):
    """Serializer for collection list"""
    watch_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Collection
        fields = ['id', 'slug', 'name', 'description', 'image', 'is_featured', 'watch_count']
    
    def get_watch_count(self, obj):
        return obj.watches.count()


class CollectionDetailSerializer(serializers.ModelSerializer):
    """Serializer for collection detail with watches"""
    watches = WatchListSerializer(many=True, read_only=True)
    
    class Meta:
        model = Collection
        fields = ['id', 'slug', 'name', 'description', 'image', 'is_featured', 'watches']
