import React from 'react';
import { useTranslation } from 'react-i18next';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/pages.css';
import WatchMovement from '../components/WatchMovement';

const About = () => {
    const { t } = useTranslation();

    useDocumentTitle(t('about.title'));
    return (
        <div className="page about-page">
            <div className="container">
                <header className="page-header">
                    <h1 className="page-title">Our Heritage</h1>
                    <p className="premium-text">Crafting excellence since 1983.</p>
                </header>

                <div className="row align-items-center mb-5">
                    <div className="col-lg-6 mb-4 mb-lg-0">
                        <div className="glass-card">
                            <h2 className="fs-3 mb-4 text-uppercase">The Art of Watchmaking</h2>
                            <p className="premium-text">
                                At Richard Watches, we believe that a timepiece is more than just a tool for telling time—it is a piece of art, a heritage to be passed down through generations. Our master watchmakers in Lucerne, Switzerland, combine centuries-old techniques with modern engineering to create watches that are as robust as they are beautiful.
                            </p>
                            <p className="premium-text">
                                Every component, from the smallest screw to the intricate balance wheel, is hand-finished and inspected to meet our exacting standards of perfection.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <img src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=1000" alt="Watchmaking" className="img-fluid rounded-4 shadow-lg" />
                    </div>
                </div>

                <div className="row align-items-center flex-row-reverse mb-5">
                    <div className="col-lg-6 mb-4 mb-lg-0">
                        <div className="glass-card border-0" style={{ background: 'rgba(241, 210, 125, 0.05)' }}>
                            <h2 className="fs-3 mb-4 text-uppercase text-gold" style={{ color: '#f1d27d' }}>Innovation at Core</h2>
                            <p className="premium-text">
                                While we respect tradition, we are not bound by it. Richard Watches has pioneered the use of space-age materials like carbon fiber and DLC-coated stainless steel in luxury horology, ensuring our watches can withstand the rigors of modern life while maintaining their elegance.
                            </p>
                            <div className="row mt-4 g-3">
                                <div className="col-6">
                                    <h4 className="fs-6 text-uppercase mb-2" style={{ color: '#f1d27d' }}>Precision</h4>
                                    <p className="small text-muted">Chronometer certified accuracy for every timepiece.</p>
                                </div>
                                <div className="col-6">
                                    <h4 className="fs-6 text-uppercase mb-2" style={{ color: '#f1d27d' }}>Durability</h4>
                                    <p className="small text-muted">Testing beyond industry standards for shock and depth.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <WatchMovement />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
