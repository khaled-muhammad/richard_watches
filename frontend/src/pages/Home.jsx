import React, { useState, useEffect } from 'react';
import '../styles/home.css'
import FunctionsRegulator from '../components/home/FunctionsRegulator'
import SizeSelector from '../components/home/SizeSelector'
import MaterialSelector from '../components/home/MaterialSelector'
import FeaturedWatch from '../components/home/FeaturedWatch'
import FeaturedGroup from '../components/home/FeaturedGroup'
import QuickViewOverlay from '../components/QuickViewOverlay'
import { watchAPI } from '../utils/api'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useFilters } from '../contexts/FilterContext'
import { useTranslation } from 'react-i18next'

const Home = () => {
    const { t } = useTranslation();
    const { filters, getQueryParams } = useFilters();
    const [selectedWatch, setSelectedWatch] = useState(null);
    const [watches, setWatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useDocumentTitle(t('home.hero'));

    useEffect(() => {
        const fetchWatches = async () => {
            try {
                setLoading(true);
                const params = {
                    ordering: '-created_at',
                    ...getQueryParams()
                };
                const response = await watchAPI.getAll(params);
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
                    specs: watch.specs,
                    materialType: watch.material_type,
                    caseSize: watch.case_size,
                    functionsCount: watch.functions_count
                }));
                setWatches(transformedWatches);
                setError(null);
            } catch (err) {
                console.error('Failed to fetch watches:', err);
                setError('Failed to load watches');
            } finally {
                setLoading(false);
            }
        };

        fetchWatches();
    }, [filters, getQueryParams]); // Re-fetch when filters change

    // Get featured watches
    const featuredWatches = watches.slice(0, 6);

    return <div id="Home" className="page">
        <div className="container">
            <div className="row g-4">
                <div className="col-12 col-md-6 col-lg-4">
                    <FunctionsRegulator />
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                    <SizeSelector />
                </div>
                <div className="col-12 col-md-12 col-lg-4">
                    <MaterialSelector />
                </div>
            </div>
        </div>

        <div className="container mt-5">
            <div className="row">
                <div className="col-12">
                    <FeaturedGroup title="FEATURED COLLECTION">
                        {loading ? (
                            <div className="text-center py-5 w-100">
                                <div className="spinner-border text-light" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            </div>
                        ) : error ? (
                            <div className="text-center py-5 w-100 text-danger">{error}</div>
                        ) : featuredWatches.length === 0 ? (
                            <div className="text-center py-5 w-100">
                                <p className="text-muted">No watches match your filters. Try adjusting your selection.</p>
                            </div>
                        ) : (
                            featuredWatches.map((watch) => (
                                <div key={watch.id} style={{ minWidth: '350px', flexShrink: 0 }}>
                                    <FeaturedWatch
                                        {...watch}
                                        onQuickView={setSelectedWatch}
                                    />
                                </div>
                            ))
                        )}
                    </FeaturedGroup>
                </div>
            </div>
        </div>

        <QuickViewOverlay
            watch={selectedWatch}
            onClose={() => setSelectedWatch(null)}
        />
    </div>
}

export default Home
