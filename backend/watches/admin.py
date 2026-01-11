from django.contrib import admin
from .models import Collection, Watch, WatchSpec


class WatchSpecInline(admin.StackedInline):
    model = WatchSpec
    can_delete = False


@admin.register(Collection)
class CollectionAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'is_featured', 'created_at']
    list_filter = ['is_featured']
    search_fields = ['name', 'description']
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Watch)
class WatchAdmin(admin.ModelAdmin):
    list_display = ['name', 'model_number', 'price', 'limited_to', 'collection', 'in_stock', 'created_at']
    list_filter = ['collection', 'in_stock', 'created_at']
    search_fields = ['name', 'model_number', 'description']
    prepopulated_fields = {'slug': ('name',)}
    inlines = [WatchSpecInline]
    list_editable = ['in_stock']
    raw_id_fields = ['collection']


@admin.register(WatchSpec)
class WatchSpecAdmin(admin.ModelAdmin):
    list_display = ['watch', 'case_material', 'diameter', 'movement']
    search_fields = ['watch__name', 'case_material', 'movement']
