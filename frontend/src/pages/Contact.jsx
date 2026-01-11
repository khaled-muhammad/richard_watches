import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/pages.css';

const Contact = () => {
    const { t } = useTranslation();

    useDocumentTitle(t('contact.title'));

    return (
        <div className="page contact-page">
            <div className="container">
                <header className="page-header">
                    <h1 className="page-title">{t('contact.title')}</h1>
                    <p className="premium-text">{t('contact.subtitle')}</p>
                </header>

                <div className="row g-4 g-lg-5">
                    <div className="col-lg-5">
                        <div className="glass-card h-100">
                            <h2 className="fs-4 mb-4 text-uppercase letter-spacing-1">{t('contact.getInTouch')}</h2>
                            <p className="premium-text mb-5">{t('contact.description')}</p>

                            <ul className="list-unstyled">
                                <li className="d-flex align-items-start gap-3 mb-4">
                                    <div className="p-3 rounded-circle bg-dark-subtle border border-secondary">
                                        <Mail size={20} className="text-gold" style={{ color: '#f1d27d' }} />
                                    </div>
                                    <div>
                                        <h4 className="fs-6 text-uppercase mb-1">{t('contact.email')}</h4>
                                        <p className="text-muted mb-0">concierge@richardwatches.com</p>
                                    </div>
                                </li>
                                <li className="d-flex align-items-start gap-3 mb-4">
                                    <div className="p-3 rounded-circle bg-dark-subtle border border-secondary">
                                        <Phone size={20} className="text-gold" style={{ color: '#f1d27d' }} />
                                    </div>
                                    <div>
                                        <h4 className="fs-6 text-uppercase mb-1">{t('contact.phone')}</h4>
                                        <p className="text-muted mb-0">+41 41 410 00 00</p>
                                    </div>
                                </li>
                                <li className="d-flex align-items-start gap-3 mb-4">
                                    <div className="p-3 rounded-circle bg-dark-subtle border border-secondary">
                                        <MapPin size={20} className="text-gold" style={{ color: '#f1d27d' }} />
                                    </div>
                                    <div>
                                        <h4 className="fs-6 text-uppercase mb-1">{t('contact.boutique')}</h4>
                                        <p className="text-muted mb-0">Bahnhofstrasse 1, Lucerne, Switzerland</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <div className="glass-card">
                            <h2 className="fs-4 mb-4 text-uppercase letter-spacing-1">{t('contact.sendMessage')}</h2>
                            <form>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label className="form-label small text-uppercase letter-spacing-1 text-muted">{t('contact.firstName')}</label>
                                            <input type="text" className="form-control form-control-glass" placeholder="John" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label className="form-label small text-uppercase letter-spacing-1 text-muted">{t('contact.lastName')}</label>
                                            <input type="text" className="form-control form-control-glass" placeholder="Doe" />
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small text-uppercase letter-spacing-1 text-muted">{t('contact.emailAddress')}</label>
                                    <input type="email" className="form-control form-control-glass" placeholder="john@example.com" />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label small text-uppercase letter-spacing-1 text-muted">{t('contact.message')}</label>
                                    <textarea className="form-control form-control-glass" rows="5" placeholder={t('contact.messagePlaceholder')}></textarea>
                                </div>
                                <button type="submit" className="btn-premium w-100">
                                    <Send size={18} className="me-2" /> {t('contact.send')}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
