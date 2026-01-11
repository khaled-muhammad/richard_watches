import { useState, useEffect } from 'react'
import { motion } from "framer-motion"
import { useFilters } from '../../contexts/FilterContext'
import { watchAPI } from '../../utils/api'

const SizeSelector = () => {
    const { filters, setFilter } = useFilters();
    const [sizes, setSizes] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch available sizes from backend
    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const response = await watchAPI.getFilterOptions();
                setSizes(response.data.sizes || []);
            } catch (error) {
                console.error('Failed to fetch filter options:', error);
                // Fallback to defaults
                setSizes([38, 40, 41, 44]);
            } finally {
                setLoading(false);
            }
        };
        fetchOptions();
    }, []);

    const handleSizeClick = (size) => {
        // Toggle off if clicking same size
        if (filters.size === size) {
            setFilter('size', null);
        } else {
            setFilter('size', size);
        }
    };

    return (
        <div className="content d-flex gap-2">
            <div>
                <p className="titler">Sizes <span style={{ color: "#D3976D" }}>
                    {filters.size ? `${filters.size}mm` : 'All'}
                </span></p>
                <div className="sizes">
                    {loading ? (
                        <div className="text-muted small">Loading...</div>
                    ) : (
                        sizes.map((size) => (
                            <div
                                key={size}
                                className="size"
                                onClick={() => handleSizeClick(size)}
                                style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
                            >
                                {filters.size === size && (
                                    <motion.div
                                        layoutId="activeSize"
                                        className="position-absolute w-100 h-100 rounded-circle"
                                        style={{ backgroundColor: '#D3976D', zIndex: 0 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                    />
                                )}

                                <span
                                    className="size-text position-relative"
                                    style={{
                                        zIndex: 1,
                                        color: filters.size === size ? 'black' : 'white',
                                        backgroundColor: 'transparent'
                                    }}
                                >
                                    {size}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

export default SizeSelector
