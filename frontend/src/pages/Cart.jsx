import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, MoveRight, ShoppingBag, Minus, Plus, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocalization } from '../contexts/LocalizationContext';
import { useCart } from '../contexts/CartContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/pages.css';

const Cart = () => {
    const { t } = useTranslation();
    const { formatPrice } = useLocalization();
    const navigate = useNavigate();
    const { cartItems, removeFromCart, updateQuantity, getCartTotal, checkout } = useCart();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [orderComplete, setOrderComplete] = useState(null);

    useDocumentTitle(t('cart.title'));

    const subtotal = getCartTotal();
    const tax = subtotal * 0.08;
    const shipping = 0;
    const total = subtotal + tax + shipping;

    const handleCheckout = () => {
        setIsCheckingOut(true);
        // Simulate checkout process
        setTimeout(() => {
            const order = checkout({
                name: 'Guest Customer',
                address: 'Checkout completed via demo',
            });
            setOrderComplete(order);
            setIsCheckingOut(false);
        }, 1500);
    };

    if (orderComplete) {
        return (
            <div className="page cart-page">
                <div className="container">
                    <motion.div
                        className="text-center py-5"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", delay: 0.2 }}
                        >
                            <CheckCircle size={80} color="#28a745" className="mb-4" />
                        </motion.div>
                        <h1 className="page-title mb-3">Order Confirmed!</h1>
                        <p className="premium-text mb-4">
                            Thank you for your purchase. Your order <strong>{orderComplete.id}</strong> is being processed.
                        </p>
                        <p className="fs-4 mb-5" style={{ color: '#f1d27d' }}>
                            Total: {formatPrice(orderComplete.total)}
                        </p>
                        <div className="d-flex gap-3 justify-content-center">
                            <Link to="/profile" className="btn-outline-premium">
                                View Orders
                            </Link>
                            <Link to="/collections" className="btn-premium">
                                <ShoppingBag size={18} className="me-2" /> Continue Shopping
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="page cart-page">
                <div className="container">
                    <header className="page-header">
                        <h1 className="page-title">{t('cart.title')}</h1>
                        <p className="premium-text">{t('cart.empty')}</p>
                    </header>
                    <div className="text-center py-5">
                        <ShoppingBag size={60} className="text-muted mb-4" />
                        <p className="mb-4">Your cart is empty</p>
                        <Link to="/collections" className="btn-premium">
                            <MoveRight size={18} className="me-2" /> Browse Collections
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page cart-page">
            <div className="container">
                <header className="page-header">
                    <h1 className="page-title">{t('cart.title')}</h1>
                    <p className="premium-text">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart</p>
                </header>

                <div className="row g-4 g-lg-5">
                    <div className="col-lg-8">
                        <AnimatePresence>
                            {cartItems.map((item) => (
                                <motion.div
                                    key={item.id}
                                    className="glass-card mb-3"
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20, height: 0 }}
                                >
                                    <div className="d-flex align-items-center gap-4">
                                        <Link to={`/watch/${item.id}`}>
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                style={{
                                                    width: '120px',
                                                    height: '120px',
                                                    objectFit: 'contain',
                                                    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
                                                }}
                                            />
                                        </Link>
                                        <div className="flex-grow-1">
                                            <Link to={`/watch/${item.id}`} className="text-decoration-none">
                                                <h3 className="fs-5 mb-1 text-white">{item.name}</h3>
                                            </Link>
                                            <p className="text-muted small mb-2">{item.model}</p>
                                            <p className="fs-5 mb-0" style={{ color: '#f1d27d' }}>
                                                {formatPrice(item.price)}
                                            </p>
                                        </div>
                                        <div className="d-flex align-items-center gap-2">
                                            <button
                                                className="btn-icon-premium btn-sm"
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="px-3 fs-5">{item.quantity}</span>
                                            <button
                                                className="btn-icon-premium btn-sm"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <div className="text-end" style={{ minWidth: '100px' }}>
                                            <p className="fs-5 mb-2" style={{ color: '#f1d27d' }}>
                                                {formatPrice(item.price * item.quantity)}
                                            </p>
                                            <button
                                                className="btn-link-premium text-danger"
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                <Trash2 size={16} className="me-1" /> {t('cart.remove')}
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        <Link to="/collections" className="btn-link-premium mt-3 d-inline-flex align-items-center">
                            <MoveRight size={18} className="me-2" /> {t('cart.continueShopping')}
                        </Link>
                    </div>

                    <div className="col-lg-4">
                        <div className="glass-card sticky-top" style={{ top: '100px' }}>
                            <h3 className="fs-5 mb-4 text-uppercase letter-spacing-1">{t('cart.orderSummary')}</h3>

                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">{t('cart.subtotal')}</span>
                                <span>{formatPrice(subtotal)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">{t('cart.tax')} (8%)</span>
                                <span>{formatPrice(tax)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-muted">{t('cart.shipping')}</span>
                                <span className="text-success">Free</span>
                            </div>

                            <hr className="border-secondary" />

                            <div className="d-flex justify-content-between mb-4">
                                <span className="fs-5 fw-bold">{t('cart.total')}</span>
                                <span className="fs-4 fw-bold" style={{ color: '#f1d27d' }}>{formatPrice(total)}</span>
                            </div>

                            <motion.button
                                className="btn-premium w-100"
                                onClick={handleCheckout}
                                disabled={isCheckingOut}
                                whileTap={{ scale: 0.98 }}
                            >
                                {isCheckingOut ? (
                                    <span className="d-flex align-items-center justify-content-center">
                                        <span className="spinner-border spinner-border-sm me-2" />
                                        Processing...
                                    </span>
                                ) : (
                                    <span className="d-flex align-items-center justify-content-center">
                                        <ShoppingBag size={18} className="me-2" /> {t('cart.checkout')}
                                    </span>
                                )}
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
