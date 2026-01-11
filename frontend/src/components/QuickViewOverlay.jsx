import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, ArrowRight, Shield, Clock, Award, ChevronRight, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLocalization } from '../contexts/LocalizationContext';
import { useCart } from '../contexts/CartContext';

const QuickViewOverlay = ({ watch, onClose }) => {
    const { t } = useTranslation();
    const { formatPrice } = useLocalization();
    const { addToCart } = useCart();
    const [addedToCart, setAddedToCart] = useState(false);

    const handleAddToCart = () => {
        if (watch) {
            addToCart({
                id: watch.id,
                name: watch.name,
                model: watch.model,
                price: watch.price,
                image: watch.image,
                baseColor: watch.baseColor
            });
            setAddedToCart(true);
            setTimeout(() => setAddedToCart(false), 2000);
        }
    };

    // Lock body scroll when modal is open
    useEffect(() => {
        if (watch) {
            document.body.style.overflow = 'hidden';
            return () => {
                document.body.style.overflow = 'unset';
            };
        }
    }, [watch]);

    const description = "A masterpiece of contemporary horology, this timepiece combines avant-garde aesthetics with traditional Swiss precision. The skeletonized dial reveals the heartbeat of the manufacture movement, while the hand-finished case reflects our commitment to excellence and innovation in high-end watchmaking.";

    const specs = [
        { icon: <Clock size={18} />, label: "Movement", value: "C.301 Caliber" },
        { icon: <Shield size={18} />, label: "Resistance", value: "10 ATM" },
        { icon: <Award size={18} />, label: "Warranty", value: "5 Years" },
    ];

    if (!watch) return null;

    const modalContent = (
        <AnimatePresence>
            <motion.div
                className="quick-view-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    width: '100vw',
                    height: '100vh',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    zIndex: 9999, // Extremely high z-index to stay on top
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 'clamp(1rem, 5vh, 4rem)',
                    overflow: 'hidden',
                    background: 'rgba(0, 0, 0, 0.4)' // Added a subtle dark overlay for better separation
                }}
            >
                <motion.div
                    className="quick-view-modal"
                    initial={{ opacity: 0, y: 30, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 30, scale: 0.98 }}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                        position: 'relative',
                        width: '100%',
                        maxWidth: '1200px',
                        background: 'linear-gradient(135deg, rgba(15, 15, 20, 0.95) 0%, rgba(25, 25, 35, 0.9) 100%)',
                        backdropFilter: 'blur(30px) saturate(150%)',
                        WebkitBackdropFilter: 'blur(30px) saturate(150%)',
                        borderRadius: '40px',
                        overflow: 'hidden',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        boxShadow: '0 50px 100px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                        display: 'flex',
                        flexDirection: 'column',
                        maxHeight: '90vh'
                    }}
                >
                    {/* Close button - Floating over content */}
                    <button
                        onClick={onClose}
                        className="modal-close-btn"
                        style={{
                            position: 'absolute',
                            top: '2rem',
                            right: '2rem',
                            zIndex: 100,
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '50%',
                            width: '50px',
                            height: '50px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <X size={24} />
                    </button>

                    {/* Scrollable Content wrapper */}
                    <div
                        className="modal-scroll-content"
                        style={{
                            overflowY: 'auto',
                            overflowX: 'hidden',
                            flex: 1,
                            scrollbarWidth: 'thin',
                            scrollbarColor: 'rgba(241, 210, 125, 0.3) transparent'
                        }}
                    >
                        <div className="row g-0 h-100">
                            {/* Visual Side */}
                            <div className="col-lg-6" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 50%, transparent 100%)', minHeight: '500px', position: 'relative' }}>
                                <div className="p-5 d-flex flex-column align-items-center justify-content-center h-100">
                                    <motion.img
                                        src={watch.image}
                                        alt={watch.name}
                                        style={{ width: '85%', height: 'auto', objectFit: 'contain', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))' }}
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ duration: 0.8, ease: "easeOut" }}
                                    />
                                    {/* Limited edition badge */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                        style={{
                                            marginTop: '2rem',
                                            padding: '0.6rem 1.2rem',
                                            borderRadius: '50px',
                                            background: 'rgba(241, 210, 125, 0.1)',
                                            border: '1px solid rgba(241, 210, 125, 0.2)',
                                            color: '#f1d27d',
                                            fontSize: '0.7rem',
                                            letterSpacing: '2px',
                                            textTransform: 'uppercase'
                                        }}
                                    >
                                        {t('watchDetail.limitedTo')} {watch.limitedTo} {t('watchDetail.pieces')}
                                    </motion.div>
                                </div>
                            </div>

                            {/* Details Side */}
                            <div className="col-lg-6" style={{ background: 'rgba(10, 10, 15, 0.5)', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
                                <div className="p-4 p-md-5 d-flex flex-column h-100">
                                    <div className="mb-auto">
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.2 }}
                                        >
                                            <span style={{ color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.8rem' }}>Maison Collection</span>
                                            <h4 style={{ color: '#f1d27d', letterSpacing: '4px', fontWeight: '300', marginTop: '0.5rem' }}>{watch.model}</h4>
                                        </motion.div>

                                        <motion.h2
                                            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'white', fontWeight: '200', marginTop: '1rem', letterSpacing: '-1px' }}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 }}
                                        >
                                            {watch.name}
                                        </motion.h2>

                                        <motion.div
                                            style={{ height: '1px', width: '60px', background: '#f1d27d', margin: '2rem 0' }}
                                            initial={{ scaleX: 0, originX: 0 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ delay: 0.4 }}
                                        />

                                        <motion.p
                                            style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'rgba(255,255,255,0.7)', fontWeight: '300', marginBottom: '3rem' }}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.5 }}
                                        >
                                            {description}
                                        </motion.p>

                                        {/* Specs Grid */}
                                        <div className="row g-4 mb-5">
                                            {specs.map((spec, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    className="col-12"
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 0.6 + (idx * 0.1) }}
                                                >
                                                    <div className="d-flex align-items-center gap-4 py-3 border-bottom border-white border-opacity-10">
                                                        <div style={{ color: '#f1d27d' }}>{spec.icon}</div>
                                                        <div>
                                                            <p style={{ margin: 0, fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px' }}>{spec.label}</p>
                                                            <p style={{ margin: 0, fontSize: '1rem', fontWeight: '400', color: 'white' }}>{spec.value}</p>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Action Area */}
                                    <motion.div
                                        className="mt-5 pt-4 d-flex flex-column flex-md-row align-items-center justify-content-between gap-4"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 1 }}
                                    >
                                        <div>
                                            <p style={{ margin: 0, fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Acquire Timepiece</p>
                                            <h3 style={{ margin: 0, fontSize: '2.2rem', color: '#f1d27d', fontWeight: 'bold' }}>{formatPrice(watch.price)}</h3>
                                        </div>
                                        <div className="d-flex gap-3 w-100 w-md-auto">
                                            <motion.button
                                                className="btn-premium flex-grow-1 px-5 py-3"
                                                onClick={handleAddToCart}
                                                whileTap={{ scale: 0.95 }}
                                                animate={{
                                                    backgroundColor: addedToCart ? '#28a745' : '#f1d27d'
                                                }}
                                            >
                                                <AnimatePresence mode="wait">
                                                    {addedToCart ? (
                                                        <motion.span
                                                            key="added"
                                                            initial={{ opacity: 0, y: 10 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            exit={{ opacity: 0, y: -10 }}
                                                            className="d-flex align-items-center justify-content-center"
                                                        >
                                                            <Check size={20} className="me-2" /> Added!
                                                        </motion.span>
                                                    ) : (
                                                        <motion.span
                                                            key="add"
                                                            initial={{ opacity: 0, y: 10 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            exit={{ opacity: 0, y: -10 }}
                                                            className="d-flex align-items-center justify-content-center"
                                                        >
                                                            <ShoppingBag size={20} className="me-2" /> {t('watchDetail.addToBag')}
                                                        </motion.span>
                                                    )}
                                                </AnimatePresence>
                                            </motion.button>
                                            <button
                                                className="btn-outline-premium p-3 d-flex align-items-center justify-content-center"
                                                onClick={() => window.location.href = `/watch/${watch.id}`}
                                                title="Full Details"
                                            >
                                                <ChevronRight size={24} />
                                            </button>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Custom Styles for this Component */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .modal-scroll-content::-webkit-scrollbar {
                    width: 4px;
                }
                .modal-scroll-content::-webkit-scrollbar-track {
                    background: transparent;
                }
                .modal-scroll-content::-webkit-scrollbar-thumb {
                    background: rgba(241, 210, 125, 0.2);
                    border-radius: 10px;
                }
                .modal-scroll-content::-webkit-scrollbar-thumb:hover {
                    background: rgba(241, 210, 125, 0.4);
                }
                .modal-close-btn:hover {
                    background: rgba(255,255,255,0.15) !important;
                    transform: rotate(90deg);
                }
                @media (max-width: 991px) {
                    .modal-scroll-content .row {
                        flex-direction: column;
                    }
                    .modal-scroll-content .col-lg-6 {
                        min-height: auto !important;
                        border-left: none !important;
                    }
                }
            `}} />
        </AnimatePresence>
    );

    return createPortal(modalContent, document.body);
};

export default QuickViewOverlay;
