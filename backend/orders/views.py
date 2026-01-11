from rest_framework import viewsets, generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import action
from django.shortcuts import get_object_or_404
from decimal import Decimal

from .models import Cart, CartItem, Wishlist, WishlistItem, Order, OrderItem
from .serializers import (
    CartSerializer, CartItemSerializer,
    WishlistSerializer, WishlistItemSerializer,
    OrderListSerializer, OrderDetailSerializer, OrderCreateSerializer
)
from watches.models import Watch


class CartView(APIView):
    """
    Shopping cart endpoint.
    
    GET: Get current user's cart
    """
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        cart, created = Cart.objects.get_or_create(user=request.user)
        serializer = CartSerializer(cart)
        return Response(serializer.data)


class CartItemView(APIView):
    """
    Cart item management endpoint.
    
    POST: Add item to cart
    DELETE: Remove item from cart
    """
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        cart, created = Cart.objects.get_or_create(user=request.user)
        watch_id = request.data.get('watch_id')
        quantity = request.data.get('quantity', 1)
        
        watch = get_object_or_404(Watch, id=watch_id)
        
        # Check if item already exists in cart
        cart_item, created = CartItem.objects.get_or_create(
            cart=cart,
            watch=watch,
            defaults={'quantity': quantity}
        )
        
        if not created:
            cart_item.quantity += quantity
            cart_item.save()
        
        serializer = CartSerializer(cart)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    def delete(self, request, item_id):
        cart = get_object_or_404(Cart, user=request.user)
        cart_item = get_object_or_404(CartItem, id=item_id, cart=cart)
        cart_item.delete()
        
        serializer = CartSerializer(cart)
        return Response(serializer.data)


class CartItemUpdateView(APIView):
    """Update cart item quantity"""
    permission_classes = [IsAuthenticated]
    
    def patch(self, request, item_id):
        cart = get_object_or_404(Cart, user=request.user)
        cart_item = get_object_or_404(CartItem, id=item_id, cart=cart)
        
        quantity = request.data.get('quantity')
        if quantity and int(quantity) > 0:
            cart_item.quantity = int(quantity)
            cart_item.save()
        
        serializer = CartSerializer(cart)
        return Response(serializer.data)


class WishlistView(APIView):
    """
    Wishlist endpoint.
    
    GET: Get current user's wishlist
    """
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        wishlist, created = Wishlist.objects.get_or_create(user=request.user)
        serializer = WishlistSerializer(wishlist)
        return Response(serializer.data)


class WishlistItemView(APIView):
    """
    Wishlist item management endpoint.
    
    POST: Add item to wishlist
    DELETE: Remove item from wishlist
    """
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        wishlist, created = Wishlist.objects.get_or_create(user=request.user)
        watch_id = request.data.get('watch_id')
        
        watch = get_object_or_404(Watch, id=watch_id)
        
        item, created = WishlistItem.objects.get_or_create(
            wishlist=wishlist,
            watch=watch
        )
        
        serializer = WishlistSerializer(wishlist)
        return Response(serializer.data, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)
    
    def delete(self, request, item_id):
        wishlist = get_object_or_404(Wishlist, user=request.user)
        item = get_object_or_404(WishlistItem, id=item_id, wishlist=wishlist)
        item.delete()
        
        serializer = WishlistSerializer(wishlist)
        return Response(serializer.data)


class OrderViewSet(viewsets.ModelViewSet):
    """
    Order management endpoint.
    
    list: Get all orders for current user
    retrieve: Get a specific order
    create: Create order from cart
    """
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)
    
    def get_serializer_class(self):
        if self.action == 'create':
            return OrderCreateSerializer
        if self.action == 'retrieve':
            return OrderDetailSerializer
        return OrderListSerializer
    
    def create(self, request):
        serializer = OrderCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Get user's cart
        cart = get_object_or_404(Cart, user=request.user)
        
        if not cart.items.exists():
            return Response(
                {'error': 'Cart is empty'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Calculate totals
        subtotal = cart.total
        tax = subtotal * Decimal('0.085')  # 8.5% tax
        total = subtotal + tax
        
        # Create order
        order = Order.objects.create(
            user=request.user,
            subtotal=subtotal,
            tax=tax,
            total=total,
            **serializer.validated_data
        )
        
        # Create order items from cart
        for cart_item in cart.items.all():
            OrderItem.objects.create(
                order=order,
                watch=cart_item.watch,
                watch_name=cart_item.watch.name,
                quantity=cart_item.quantity,
                price_at_time=cart_item.watch.price
            )
        
        # Clear cart
        cart.items.all().delete()
        
        return Response(
            OrderDetailSerializer(order).data,
            status=status.HTTP_201_CREATED
        )
