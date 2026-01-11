from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    CartView, CartItemView, CartItemUpdateView,
    WishlistView, WishlistItemView,
    OrderViewSet
)

router = DefaultRouter()
router.register(r'orders', OrderViewSet, basename='order')

urlpatterns = [
    # Cart
    path('cart/', CartView.as_view(), name='cart'),
    path('cart/items/', CartItemView.as_view(), name='cart-items'),
    path('cart/items/<int:item_id>/', CartItemView.as_view(), name='cart-item-delete'),
    path('cart/items/<int:item_id>/update/', CartItemUpdateView.as_view(), name='cart-item-update'),
    
    # Wishlist
    path('wishlist/', WishlistView.as_view(), name='wishlist'),
    path('wishlist/items/', WishlistItemView.as_view(), name='wishlist-items'),
    path('wishlist/items/<int:item_id>/', WishlistItemView.as_view(), name='wishlist-item-delete'),
    
    # Orders
    path('', include(router.urls)),
]
