import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/pages.css';
import FeaturedWatch from '../components/home/FeaturedWatch';
import QuickViewOverlay from '../components/QuickViewOverlay';
import { watchAPI } from '../utils/api';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const Collections = () => {
    const { t } = useTranslation();
    const [selectedWatch, setSelectedWatch] = useState(null);
    const [watches, setWatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useDocumentTitle(t('collections.title'));

    useEffect(() => {
        const fetchWatches = async () => {
            try {
                setLoading(true);
                const response = await watchAPI.getAll();
                // Transform API data to match frontend format
                const transformedWatches = response.data.results.map(watch => ({
                    id: watch.slug,
                    baseColor: watch.base_color,
                    model: watch.model_number,
                    name: watch.name,
                    limitedTo: watch.limited_to,
                    image: watch.image,
                    price: parseFloat(watch.price),
                    description: watch.description,
                    specs: watch.specs
                }));
                setWatches(transformedWatches);
            } catch (err) {
                console.error('Failed to fetch watches:', err);
                setError('Failed to load watches');
            } finally {
                setLoading(false);
            }
        };

        fetchWatches();
    }, []);

    return (
        <div className="page collections-page">
            <div className="container">
                <header className="page-header">
                    <h1 className="page-title">{t('collections.title')}</h1>
                    <p className="premium-text">{t('collections.subtitle')}</p>
                </header>

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-light" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : error ? (
                    <div className="text-center py-5 text-danger">{error}</div>
                ) : (
                    <div className="row g-4">
                        {watches.map((watch) => (
                            <div key={watch.id} className="col-12 col-md-6 col-lg-4">
                                <FeaturedWatch
                                    {...watch}
                                    onQuickView={setSelectedWatch}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <QuickViewOverlay
                watch={selectedWatch}
                onClose={() => setSelectedWatch(null)}
            />
        </div>
    );
};

export default Collections;
