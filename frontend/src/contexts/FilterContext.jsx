import React, { createContext, useContext, useState, useCallback } from 'react';

const FilterContext = createContext();

export const useFilters = () => {
    const context = useContext(FilterContext);
    if (!context) {
        throw new Error('useFilters must be used within FilterProvider');
    }
    return context;
};

export const FilterProvider = ({ children }) => {
    const [filters, setFilters] = useState({
        material: null,      // 'red-gold', 'titanium', 'carbon', 'platinum', 'ceramic'
        size: null,          // 33-40 (mm)
        functions: null,     // 1, 2, 3 (dial count)
        specialFeatures: false,
        search: ''           // Search query
    });

    const setFilter = useCallback((key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }));
    }, []);

    const clearFilters = useCallback(() => {
        setFilters({
            material: null,
            size: null,
            functions: null,
            specialFeatures: false,
            search: ''
        });
    }, []);

    // Build query params for API call
    const getQueryParams = useCallback(() => {
        const params = {};
        if (filters.material) params.material = filters.material;
        if (filters.size) params.size = filters.size;
        if (filters.functions) params.functions = filters.functions;
        if (filters.search) params.search = filters.search;
        return params;
    }, [filters]);

    const value = {
        filters,
        setFilter,
        clearFilters,
        getQueryParams
    };

    return (
        <FilterContext.Provider value={value}>
            {children}
        </FilterContext.Provider>
    );
};

export default FilterContext;
