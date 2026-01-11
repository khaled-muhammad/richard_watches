import { useState, useEffect } from 'react'
import { Search, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useFilters } from '../../contexts/FilterContext'
import { watchAPI } from '../../utils/api'

const MaterialSelector = () => {
    const { filters, setFilter } = useFilters();
    const [showSearch, setShowSearch] = useState(false);
    const [searchInput, setSearchInput] = useState('');
    const [materials, setMaterials] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch available materials from backend
    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const response = await watchAPI.getFilterOptions();
                setMaterials(response.data.materials || []);
            } catch (error) {
                console.error('Failed to fetch filter options:', error);
                // Fallback to defaults
                setMaterials([
                    { name: "Red Gold", class: "red-gold", value: "red-gold" },
                    { name: "Titanium", class: "bg-secondary", value: "titanium" },
                ]);
            } finally {
                setLoading(false);
            }
        };
        fetchOptions();
    }, []);

    const selectedMaterial = materials.find(m => m.value === filters.material);

    const handleMaterialClick = (mat) => {
        if (filters.material === mat.value) {
            setFilter('material', null);
        } else {
            setFilter('material', mat.value);
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setFilter('search', searchInput);
        setShowSearch(false);
    };

    const handleClearSearch = () => {
        setSearchInput('');
        setFilter('search', '');
    };

    return (
        <div className="content d-flex gap-2">
            <div className="w-100">
                <p className="titler">Materials <span style={{ color: "#D3976D" }}>
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={filters.search || (selectedMaterial?.name || 'All')}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {filters.search ? `"${filters.search}"` : (selectedMaterial?.name || 'All')}
                        </motion.span>
                    </AnimatePresence>
                </span></p>

                <AnimatePresence mode="wait">
                    {showSearch ? (
                        <motion.form
                            key="search-form"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            onSubmit={handleSearchSubmit}
                            className="d-flex gap-2 align-items-center w-100"
                        >
                            <input
                                type="text"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                placeholder="Search watches..."
                                autoFocus
                                className="form-control-glass flex-grow-1"
                                style={{
                                    background: 'rgba(255,255,255,0.1)',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    borderRadius: '8px',
                                    padding: '8px 12px',
                                    color: 'white',
                                    fontSize: '14px'
                                }}
                            />
                            <motion.button
                                type="submit"
                                className="search-btn"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <Search size={18} />
                            </motion.button>
                            <motion.button
                                type="button"
                                className="search-btn"
                                onClick={() => setShowSearch(false)}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <X size={18} />
                            </motion.button>
                        </motion.form>
                    ) : (
                        <motion.div
                            key="material-selector"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="d-flex justify-content-between align-items-center w-100 flex-wrap gap-3"
                        >
                            <div className="colors-selector d-flex gap-2">
                                {loading ? (
                                    <div className="text-muted small">Loading...</div>
                                ) : (
                                    materials.map((mat, index) => (
                                        <motion.div
                                            key={index}
                                            className="color-container"
                                            onClick={() => handleMaterialClick(mat)}
                                            style={{ cursor: 'pointer', position: 'relative' }}
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            title={mat.name}
                                        >
                                            {filters.material === mat.value && (
                                                <motion.div
                                                    layoutId="selectedMaterialRing"
                                                    className="position-absolute rounded-circle"
                                                    style={{
                                                        inset: -5,
                                                        border: '2px solid rgba(255, 255, 255, 0.5)',
                                                        zIndex: 0
                                                    }}
                                                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                                />
                                            )}

                                            <motion.div
                                                className={`color ${mat.class}`}
                                                animate={{
                                                    scale: filters.material === mat.value ? 1.5 : 1
                                                }}
                                                style={{ zIndex: 1 }}
                                            ></motion.div>
                                        </motion.div>
                                    ))
                                )}
                            </div>
                            <div className="search d-flex gap-2">
                                {filters.search && (
                                    <motion.button
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="search-btn"
                                        onClick={handleClearSearch}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        title="Clear search"
                                        style={{ backgroundColor: 'rgba(220, 53, 69, 0.3)' }}
                                    >
                                        <X size={18} />
                                    </motion.button>
                                )}
                                <motion.button
                                    className="search-btn"
                                    onClick={() => setShowSearch(true)}
                                    whileHover={{ scale: 1.1, rotate: 90 }}
                                    whileTap={{ scale: 0.9 }}
                                    title="Search watches"
                                >
                                    <Search />
                                </motion.button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}

export default MaterialSelector
