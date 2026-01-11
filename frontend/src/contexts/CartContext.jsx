import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};

const CART_STORAGE_KEY = 'richard_watches_cart';
const ORDERS_STORAGE_KEY = 'richard_watches_orders';

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [orders, setOrders] = useState([]);

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
        if (savedCart) {
            try {
                setCartItems(JSON.parse(savedCart));
            } catch (e) {
                console.error('Failed to parse cart:', e);
            }
        }
        if (savedOrders) {
            try {
                setOrders(JSON.parse(savedOrders));
            } catch (e) {
                console.error('Failed to parse orders:', e);
            }
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    }, [cartItems]);

    // Save orders to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    }, [orders]);

    const addToCart = useCallback((watch) => {
        setCartItems(prev => {
            const existing = prev.find(item => item.id === watch.id);
            if (existing) {
                return prev.map(item =>
                    item.id === watch.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...watch, quantity: 1 }];
        });
    }, []);

    const removeFromCart = useCallback((itemId) => {
        setCartItems(prev => prev.filter(item => item.id !== itemId));
    }, []);

    const updateQuantity = useCallback((itemId, quantity) => {
        if (quantity < 1) {
            removeFromCart(itemId);
            return;
        }
        setCartItems(prev =>
            prev.map(item =>
                item.id === itemId ? { ...item, quantity } : item
            )
        );
    }, [removeFromCart]);

    const clearCart = useCallback(() => {
        setCartItems([]);
    }, []);

    const getCartTotal = useCallback(() => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    }, [cartItems]);

    const getCartCount = useCallback(() => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    }, [cartItems]);

    const checkout = useCallback((shippingInfo) => {
        const order = {
            id: `ORD-${Date.now()}`,
            items: [...cartItems],
            subtotal: getCartTotal(),
            tax: getCartTotal() * 0.08, // 8% tax
            shipping: 0, // Free shipping
            total: getCartTotal() * 1.08,
            shippingInfo,
            status: 'Processing',
            date: new Date().toISOString(),
        };

        setOrders(prev => [order, ...prev]);
        clearCart();
        return order;
    }, [cartItems, getCartTotal, clearCart]);

    const value = {
        cartItems,
        orders,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        checkout
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export default CartContext;
