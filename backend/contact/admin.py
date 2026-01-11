from django.contrib import admin
from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['first_name', 'last_name', 'email', 'is_read', 'created_at']
    list_filter = ['is_read', 'created_at']
    search_fields = ['first_name', 'last_name', 'email', 'message']
    readonly_fields = ['first_name', 'last_name', 'email', 'message', 'created_at']
    list_editable = ['is_read']
    
    def has_add_permission(self, request):
        return False  # Messages can only be created via API
