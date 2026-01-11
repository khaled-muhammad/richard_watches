import React, { createContext, useContext, useState, useEffect } from 'react';

const LocalizationContext = createContext();

export const useLocalization = () => {
    const context = useContext(LocalizationContext);
    if (!context) {
        throw new Error('useLocalization must be used within LocalizationProvider');
    }
    return context;
};

export const LocalizationProvider = ({ children }) => {
    const [currency, setCurrency] = useState(() => {
        return localStorage.getItem('selectedCurrency') || 'USD';
    });

    useEffect(() => {
        localStorage.setItem('selectedCurrency', currency);
    }, [currency]);

    const currencyConfig = {
        USD: { symbol: '$', locale: 'en-US' },
        EUR: { symbol: '€', locale: 'de-DE' },
        GBP: { symbol: '£', locale: 'en-GB' },
        CHF: { symbol: 'CHF', locale: 'de-CH' },
        JPY: { symbol: '¥', locale: 'ja-JP' },
        AED: { symbol: 'د.إ', locale: 'ar-AE' }
    };

    const formatPrice = (amount) => {
        const config = currencyConfig[currency];

        // Convert base price (USD) to selected currency
        const rates = {
            USD: 1,
            EUR: 0.92,
            GBP: 0.79,
            CHF: 0.88,
            JPY: 149.50,
            AED: 3.67
        };

        const convertedAmount = amount * rates[currency];

        // Format based on currency
        if (currency === 'JPY') {
            return `${config.symbol}${Math.round(convertedAmount).toLocaleString(config.locale)}`;
        }

        return new Intl.NumberFormat(config.locale, {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(convertedAmount);
    };

    const value = {
        currency,
        setCurrency,
        formatPrice,
        currencySymbol: currencyConfig[currency].symbol
    };

    return (
        <LocalizationContext.Provider value={value}>
            {children}
        </LocalizationContext.Provider>
    );
};
