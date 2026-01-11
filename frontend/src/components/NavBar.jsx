import React, { useState, useRef, useEffect } from 'react';
import { Heart, ShoppingBag, User, ChevronDown } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLocalization } from '../contexts/LocalizationContext';
import { useCart } from '../contexts/CartContext';

const NavBar = () => {
  const { t, i18n } = useTranslation();
  const { currency, setCurrency } = useLocalization();
  const { getCartCount } = useCart();
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartCount = getCartCount();

  const languageRef = useRef(null);
  const currencyRef = useRef(null);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
    { code: 'it', name: 'Italiano' },
    { code: 'es', name: 'Español' },
    { code: 'ja', name: '日本語' }
  ];

  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' }
  ];

  // Get current language display code
  const currentLangCode = i18n.language.split('-')[0].toUpperCase();

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (languageRef.current && !languageRef.current.contains(event.target)) {
        setShowLanguageDropdown(false);
      }
      if (currencyRef.current && !currencyRef.current.contains(event.target)) {
        setShowCurrencyDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const changeLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    setShowLanguageDropdown(false);
  };

  const changeCurrency = (currCode) => {
    setCurrency(currCode);
    setShowCurrencyDropdown(false);
  };

  return (
    <nav className={`navbar navbar-expand-lg fixed-top navbar-glassy ${isMenuOpen ? 'mobile-menu-open' : ''}`}>
      <div className="container navbar-container">

        <NavLink className="navbar-brand logo-premium text-uppercase" to="/">Richard Watches</NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className="navbar-nav align-items-center">
            <li className="nav-item"><NavLink className="nav-link" to="/collections">{t('nav.collections')}</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/about">{t('nav.about')}</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/contact">{t('nav.contact')}</NavLink></li>
          </ul>
        </div>

        <div className="nav-utils-right d-none d-lg-flex align-items-center">
          <div className="util-group d-flex align-items-center me-3">
            {/* Language Selector */}
            <div className="util-item-dropdown" ref={languageRef}>
              <div
                className="util-item"
                onClick={() => {
                  setShowLanguageDropdown(!showLanguageDropdown);
                  setShowCurrencyDropdown(false);
                }}
              >
                <span>{currentLangCode}</span> <ChevronDown size={12} />
              </div>
              {showLanguageDropdown && (
                <div className="util-dropdown">
                  {languages.map((lang) => (
                    <div
                      key={lang.code}
                      className={`util-dropdown-item ${i18n.language.startsWith(lang.code) ? 'active' : ''}`}
                      onClick={() => changeLanguage(lang.code)}
                    >
                      <span className="dropdown-code">{lang.code.toUpperCase()}</span>
                      <span className="dropdown-name">{lang.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Currency Selector */}
            <div className="util-item-dropdown ms-3" ref={currencyRef}>
              <div
                className="util-item"
                onClick={() => {
                  setShowCurrencyDropdown(!showCurrencyDropdown);
                  setShowLanguageDropdown(false);
                }}
              >
                <span>{currency}</span> <ChevronDown size={12} />
              </div>
              {showCurrencyDropdown && (
                <div className="util-dropdown">
                  {currencies.map((curr) => (
                    <div
                      key={curr.code}
                      className={`util-dropdown-item ${currency === curr.code ? 'active' : ''}`}
                      onClick={() => changeCurrency(curr.code)}
                    >
                      <span className="dropdown-code">{curr.code}</span>
                      <span className="dropdown-name">{curr.symbol} {curr.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="nav-icons-group d-flex align-items-center">
            <NavLink to="/wishlist" className="nav-icon-link"><Heart size={20} strokeWidth={1.5} /></NavLink>
            <NavLink to="/profile" className="nav-icon-link"><User size={20} strokeWidth={1.5} /></NavLink>
            <NavLink to="/cart" className="nav-icon-link position-relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </NavLink>
          </div>
        </div>

      </div>
    </nav>
  );
}

export default NavBar