import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingBag, Heart, Share2, Ruler, ShieldCheck, Clock, ArrowLeft, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocalization } from '../contexts/LocalizationContext';
import { useCart } from '../contexts/CartContext';
import { watchAPI } from '../utils/api';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/pages.css';

const WatchDetail = () => {
    const { id } = useParams();
    const { t } = useTranslation();
    const { formatPrice } = useLocalization();
    const { addToCart } = useCart();
    const [watch, setWatch] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [addedToCart, setAddedToCart] = useState(false);

    useDocumentTitle(watch?.name || 'Loading...');

    useEffect(() => {
        const fetchWatch = async () => {
            try {
                setLoading(true);
                const response = await watchAPI.getBySlug(id);
                setWatch(response.data);
            } catch (err) {
                console.error('Failed to fetch watch:', err);
                setError('Watch not found');
            } finally {
                setLoading(false);
            }
        };

        fetchWatch();
    }, [id]);

    const handleAddToCart = () => {
        if (watch) {
            addToCart({
                id: watch.slug,
                name: watch.name,
                model: watch.model_number,
                price: parseFloat(watch.price),
                image: watch.image,
                baseColor: watch.base_color
            });
            setAddedToCart(true);
            setTimeout(() => setAddedToCart(false), 2000);
        }
    };

    if (loading) {
        return (
            <div className="page watch-detail-page">
                <div className="container text-center py-5">
                    <div className="spinner-border text-light" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !watch) {
        return (
            <div className="page watch-detail-page">
                <div className="container text-center py-5">
                    <h2 className="text-danger mb-4">{error || 'Watch not found'}</h2>
                    <Link to="/collections" className="btn-premium">
                        <ArrowLeft size={18} className="me-2" /> Back to Collections
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="page watch-detail-page">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-7 text-center">
                        <div className="watch-display-large">
                            <img
                                src={watch.image}
                                alt={watch.name}
                                className="img-fluid"
                                style={{ maxHeight: '70vh', filter: 'drop-shadow(0 20px 50px rgba(0,0,0,0.8))' }}
                            />
                        </div>
                    </div>
                    <div className="col-lg-5">
                        <div className="watch-meta mb-4">
                            <span className="text-uppercase text-muted small letter-spacing-2">{watch.model_number}</span>
                            <h1 className="page-title text-start mb-2">{watch.name}</h1>
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <span className="fs-3 fw-bold" style={{ color: '#f1d27d' }}>
                                    {formatPrice(parseFloat(watch.price))}
                                </span>
                                <span className="premium-badge-pill">
                                    {t('watchDetail.limitedTo')} {watch.limited_to} {t('watchDetail.pieces')}
                                </span>
                            </div>
                            <p className="premium-text mb-5">{watch.description}</p>

                            <div className="d-flex gap-3 mb-5">
                                <motion.button
                                    className="btn-premium flex-grow-1"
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
                                                <Check size={20} className="me-2" /> Added to Cart!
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
                                <button className="btn-icon-premium">
                                    <Heart size={20} />
                                </button>
                                <button className="btn-icon-premium">
                                    <Share2 size={20} />
                                </button>
                            </div>

                            {watch.specs && (
                                <div className="glass-card p-4">
                                    <h3 className="fs-5 mb-4 text-uppercase letter-spacing-1">
                                        {t('watchDetail.technicalSpecs')}
                                    </h3>
                                    <div className="spec-item">
                                        <span className="spec-label"><Ruler size={14} className="me-2" /> {t('watchDetail.case')}</span>
                                        <span className="spec-value">{watch.specs.case_material}</span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="spec-label"><Ruler size={14} className="me-2" /> {t('watchDetail.diameter')}</span>
                                        <span className="spec-value">{watch.specs.diameter}</span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="spec-label"><Clock size={14} className="me-2" /> {t('watchDetail.movement')}</span>
                                        <span className="spec-value">{watch.specs.movement}</span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="spec-label"><ShieldCheck size={14} className="me-2" /> {t('watchDetail.waterResistance')}</span>
                                        <span className="spec-value">{watch.specs.water_resistance}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WatchDetail;
