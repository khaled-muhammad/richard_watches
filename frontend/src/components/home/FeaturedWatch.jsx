import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const clamp = (value, min = 0, max = 255) => Math.max(min, Math.min(max, value))

const hexToRgb = (hex) => {
    if (!hex) return null
    const normalized = hex.replace('#', '')
    const value = normalized.length === 3
        ? normalized.split('').map((char) => char + char).join('')
        : normalized
    if (value.length !== 6) return null

    const parsed = Number.parseInt(value, 16)
    if (Number.isNaN(parsed)) return null

    return {
        r: (parsed >> 16) & 255,
        g: (parsed >> 8) & 255,
        b: parsed & 255,
    }
}

const rgbToHex = ({ r, g, b }) => `#${[r, g, b]
    .map((channel) => clamp(Math.round(channel)).toString(16).padStart(2, '0'))
    .join('')}`

const mixColors = (colorA, colorB, weight) => {
    const ratio = clamp(weight, 0, 1)
    return {
        r: Math.round(colorA.r * (1 - ratio) + colorB.r * ratio),
        g: Math.round(colorA.g * (1 - ratio) + colorB.g * ratio),
        b: Math.round(colorA.b * (1 - ratio) + colorB.b * ratio),
    }
}

const getLuminance = ({ r, g, b }) => {
    const srgb = [r, g, b].map((channel) => {
        const value = channel / 255
        return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4)
    })
    return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2]
}

const getContrastColor = (rgb) => (getLuminance(rgb) > 0.5 ? '#111111' : '#f5f5f5')

const createWatchTheme = (baseHex) => {
    const base = hexToRgb(baseHex)
    if (!base) {
        return {
            bg: '#050505',
            foreground: '#f5f5f5',
            limitBg: 'rgba(255, 255, 255, 0.12)',
            accent: '#bfbfbf',
            accentSoft: '#a0a0a0',
        }
    }

    const bg = mixColors(base, { r: 0, g: 0, b: 0 }, 0.75)
    const accent = mixColors(base, { r: 255, g: 255, b: 255 }, 0.15)
    const accentSoft = mixColors(base, { r: 255, g: 255, b: 255 }, 0.35)
    const limitBase = mixColors(base, { r: 255, g: 255, b: 255 }, 0.65)

    return {
        bg: rgbToHex(bg),
        foreground: getContrastColor(bg),
        limitBg: `rgba(${limitBase.r}, ${limitBase.g}, ${limitBase.b}, 0.12)`,
        accent: rgbToHex(accent),
        accentSoft: rgbToHex(accentSoft),
    }
}

const FeaturedWatch = ({ id, baseColor, model, name, limitedTo, image, price, onQuickView }) => {
    const theme = createWatchTheme(baseColor)
    const navigate = useNavigate();
    const { t } = useTranslation();

    const watchStyles = {
        '--watch-bg': theme.bg,
        '--watch-foreground': theme.foreground,
        '--watch-limit-bg': theme.limitBg,
        '--watch-accent': theme.accent,
        '--watch-accent-soft': theme.accentSoft,
        cursor: 'pointer'
    }

    const handleClick = () => {
        if (window.innerWidth < 768) {
            navigate(`/watch/${id}`);
        } else if (onQuickView) {
            onQuickView({ id, baseColor, model, name, limitedTo, image, price });
        }
    }

    return (
        <motion.div
            className="featured-watch-box pt-3"
            style={watchStyles}
            onClick={handleClick}
            whileHover={{
                scale: 1.02,
                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.7)",
                borderColor: "rgba(255, 255, 255, 0.25)"
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
            <div className="limit">
                <p className='fw-light'><span>{t('watchDetail.limitedTo')}</span> {limitedTo} {t('watchDetail.pieces')}</p>
            </div>
            <div className="watch-wrapper">
                <motion.img
                    src={image}
                    className='w-100'
                    alt={name}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                />
            </div>
            <div className="watch-info">
                <p className='watch-model'>{model}</p>
                <p className='watch-name'>{name}</p>
            </div>
        </motion.div>
    )
}

export default FeaturedWatch
