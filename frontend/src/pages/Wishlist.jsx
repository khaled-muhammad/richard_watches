import React from 'react';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLocalization } from '../contexts/LocalizationContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/pages.css';

const Wishlist = () => {
    const { t } = useTranslation();
    const { formatPrice } = useLocalization();

    useDocumentTitle(t('wishlist.title'));

    // Mock wishlist data
    const wishlistItems = [
        {
            id: 'space-timer-jupiter-gold',
            name: 'Space Timer Jupiter gold',
            price: 16500,
            image: 'https://chronoswiss.com/cdn-cgi/image/format=webp,quality=100,slow-connection-quality=50,fit=scale-down,width=640/storage/2230-2708b2412956154055212bc02d041e43/Chronoswiss_Space-Timer-Jupiter-Gold_CH-9341_2-CUBK_front_tw_left.png'
        }
    ];

    return (
        <div className="page wishlist-page">
            <div className="container">
                <header className="page-header">
                    <h1 className="page-title">{t('wishlist.title')}</h1>
                    <p className="premium-text">{t('wishlist.subtitle')}</p>
                </header>

                {wishlistItems.length > 0 ? (
                    <div className="row g-4">
                        {wishlistItems.map((item) => (
                            <div key={item.id} className="col-md-6 col-lg-4">
                                <div className="glass-card p-0 overflow-hidden">
                                    <div className="p-4 text-center bg-dark bg-opacity-50">
                                        <img src={item.image} alt={item.name} className="img-fluid" style={{ maxHeight: '250px' }} />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="fs-5 mb-1 text-uppercase">{item.name}</h3>
                                        <p className="fs-5 fw-bold mb-4" style={{ color: '#f1d27d' }}>{formatPrice(item.price)}</p>
                                        <div className="d-flex gap-2">
                                            <button className="btn-premium flex-grow-1 py-2">
                                                <ShoppingBag size={16} className="me-2" /> {t('wishlist.addToBag')}
                                            </button>
                                            <button className="btn-danger-premium px-3">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="glass-card text-center py-5">
                        <Heart size={48} className="text-muted mb-3" />
                        <h3 className="fs-4">{t('wishlist.empty')}</h3>
                        <p className="text-muted">{t('wishlist.emptyText')}</p>
                        <button className="btn-premium mt-3">{t('wishlist.explore')}</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
