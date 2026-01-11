import React from 'react';
import { Link } from 'react-router-dom';
import { User, Package, Settings, LogOut, ChevronRight, ShoppingBag } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../contexts/CartContext';
import { useLocalization } from '../contexts/LocalizationContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/pages.css';

const Profile = () => {
    const { t } = useTranslation();
    const { orders } = useCart();
    const { formatPrice } = useLocalization();

    useDocumentTitle(t('profile.title'));

    return (
        <div className="page profile-page">
            <div className="container">
                <header className="page-header">
                    <h1 className="page-title">{t('profile.title')}</h1>
                    <p className="premium-text">{t('profile.subtitle')}</p>
                </header>

                <div className="row g-4">
                    <div className="col-lg-4">
                        <div className="glass-card text-center">
                            <div className="mb-4">
                                <div
                                    className="rounded-circle mx-auto d-flex align-items-center justify-content-center"
                                    style={{
                                        width: '120px',
                                        height: '120px',
                                        background: 'linear-gradient(135deg, #f1d27d, #d4a84b)',
                                    }}
                                >
                                    <User size={50} color="black" />
                                </div>
                            </div>
                            <h2 className="fs-4 mb-1">Guest User</h2>
                            <p className="text-muted mb-4">guest@richard-watches.com</p>
                            <button className="btn-outline-premium btn-sm w-100">
                                <Settings size={16} className="me-2" /> {t('profile.editProfile')}
                            </button>
                        </div>

                        <div className="glass-card mt-4">
                            <h3 className="fs-6 text-uppercase letter-spacing-1 mb-3">Quick Links</h3>
                            <Link to="/cart" className="d-flex align-items-center justify-content-between py-2 text-decoration-none text-white">
                                <span><ShoppingBag size={18} className="me-2" /> Cart</span>
                                <ChevronRight size={18} />
                            </Link>
                            <Link to="/wishlist" className="d-flex align-items-center justify-content-between py-2 text-decoration-none text-white">
                                <span><Package size={18} className="me-2" /> Wishlist</span>
                                <ChevronRight size={18} />
                            </Link>
                        </div>
                    </div>

                    <div className="col-lg-8">
                        <div className="glass-card">
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <h3 className="fs-5 mb-0">
                                    <Package size={20} className="me-2" /> {t('profile.orderHistory')}
                                </h3>
                                <span className="premium-badge">{orders.length} orders</span>
                            </div>

                            {orders.length === 0 ? (
                                <div className="text-center py-5">
                                    <Package size={50} className="text-muted mb-3" />
                                    <p className="text-muted mb-4">No orders yet</p>
                                    <Link to="/collections" className="btn-premium">
                                        Start Shopping
                                    </Link>
                                </div>
                            ) : (
                                <div className="premium-table-container">
                                    <table className="premium-table">
                                        <thead>
                                            <tr>
                                                <th>{t('profile.orderId')}</th>
                                                <th>{t('profile.orderDate')}</th>
                                                <th>Items</th>
                                                <th>{t('profile.orderTotal')}</th>
                                                <th>{t('profile.orderStatus')}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {orders.map((order) => (
                                                <tr key={order.id}>
                                                    <td className="fw-bold">{order.id}</td>
                                                    <td>{new Date(order.date).toLocaleDateString()}</td>
                                                    <td>
                                                        {order.items.map(item => item.name).slice(0, 2).join(', ')}
                                                        {order.items.length > 2 && ` +${order.items.length - 2} more`}
                                                    </td>
                                                    <td style={{ color: '#f1d27d' }}>{formatPrice(order.total)}</td>
                                                    <td>
                                                        <span className="premium-badge premium-badge-success">
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
