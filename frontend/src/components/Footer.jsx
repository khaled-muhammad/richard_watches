import React from 'react';
import { NavLink } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, Send, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import '../styles/footer.css';

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="footer">
            <div className="container">
                <div className="row g-4 g-lg-5">
                    <div className="col-lg-4">
                        <NavLink to="/" className="footer-logo">Richard Watches</NavLink>
                        <p className="footer-tagline">
                            {t('footer.tagline')}
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-link"><Instagram size={20} /></a>
                            <a href="#" className="social-link"><Twitter size={20} /></a>
                            <a href="#" className="social-link"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div className="col-lg-2 col-md-4">
                        <h4 className="footer-column-title">{t('footer.maison')}</h4>
                        <ul className="footer-links">
                            <li className="footer-link-item"><NavLink to="/collections" className="footer-link">{t('nav.collections')}</NavLink></li>
                            <li className="footer-link-item"><NavLink to="/about" className="footer-link">{t('footer.ourStory')}</NavLink></li>
                            <li className="footer-link-item"><NavLink to="/contact" className="footer-link">{t('nav.contact')}</NavLink></li>
                            <li className="footer-link-item"><a href="#" className="footer-link">{t('footer.boutiques')}</a></li>
                        </ul>
                    </div>

                    <div className="col-lg-2 col-md-4">
                        <h4 className="footer-column-title">{t('footer.concierge')}</h4>
                        <ul className="footer-links">
                            <li className="footer-link-item"><a href="#" className="footer-link">{t('footer.customerCare')}</a></li>
                            <li className="footer-link-item"><a href="#" className="footer-link">{t('footer.shipping')}</a></li>
                            <li className="footer-link-item"><a href="#" className="footer-link">{t('footer.productCare')}</a></li>
                            <li className="footer-link-item"><a href="#" className="footer-link">{t('footer.warranty')}</a></li>
                        </ul>
                    </div>

                    <div className="col-lg-4 col-md-4">
                        <h4 className="footer-column-title">{t('footer.journal')}</h4>
                        <p className="footer-tagline mb-3">{t('footer.newsletterText')}</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="position-relative">
                                <input
                                    type="email"
                                    className="newsletter-input"
                                    placeholder={t('footer.emailPlaceholder')}
                                />
                                <button
                                    type="submit"
                                    className="btn-premium position-absolute top-50 end-0 translate-middle-y me-1 px-3 py-2"
                                    style={{ borderRadius: '10px' }}
                                >
                                    <Send size={16} />
                                </button>
                            </div>
                        </form>
                        <p className="text-muted small mt-3 d-flex align-items-center gap-1" style={{ opacity: 0.5 }}>
                            {t('footer.privacyPolicy')} <ArrowUpRight size={12} />
                        </p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <p className="copyright-text">
                                © {new Date().getFullYear()} {t('footer.copyright')}
                            </p>
                        </div>
                        <div className="col-lg-6">
                            <div className="legal-links">
                                <a href="#" className="legal-link">{t('footer.cookies')}</a>
                                <a href="#" className="legal-link">{t('footer.terms')}</a>
                                <a href="#" className="legal-link">{t('footer.legal')}</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
