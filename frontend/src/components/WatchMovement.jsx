import React from 'react';
import { motion } from 'framer-motion';

const Gear = ({ size, teeth, duration, clockwise = true, x, y, color = '#f1d27d', opacity = 0.8 }) => {
    const radius = size / 2;
    const toothDepth = size * 0.1;
    const innerRadius = radius - toothDepth;

    // Generate gear path
    const points = [];
    for (let i = 0; i < teeth; i++) {
        const angle = (i / teeth) * Math.PI * 2;
        const nextAngle = ((i + 0.5) / teeth) * Math.PI * 2;
        const nextNextAngle = ((i + 1) / teeth) * Math.PI * 2;

        points.push(`${x + radius * Math.cos(angle)},${y + radius * Math.sin(angle)}`);
        points.push(`${x + radius * Math.cos(nextAngle)},${y + radius * Math.sin(nextAngle)}`);
        points.push(`${x + innerRadius * Math.cos(nextAngle)},${y + innerRadius * Math.sin(nextAngle)}`);
        points.push(`${x + innerRadius * Math.cos(nextNextAngle)},${y + innerRadius * Math.sin(nextNextAngle)}`);
    }

    return (
        <motion.path
            d={`M ${points.join(' L ')} Z`}
            fill="transparent"
            stroke={color}
            strokeWidth="1"
            style={{ opacity, originX: `${x}px`, originY: `${y}px` }}
            animate={{ rotate: clockwise ? 360 : -360 }}
            transition={{ duration, repeat: Infinity, ease: "linear" }}
        />
    );
};

const WatchMovement = () => {
    return (
        <div className="watch-movement-container" style={{
            position: 'relative',
            width: '100%',
            height: '400px',
            background: 'radial-gradient(circle at 50% 50%, rgba(241, 210, 125, 0.05) 0%, transparent 70%)',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)'
        }}>
            <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ filter: 'drop-shadow(0 0 10px rgba(241, 190, 125, 0.2))' }}>
                <defs>
                    <radialGradient id="jewelGradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#ff4d4d" />
                        <stop offset="100%" stopColor="#800000" />
                    </radialGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Main Plate Background */}
                <circle cx="200" cy="200" r="180" fill="rgba(15, 15, 15, 0.8)" stroke="rgba(241, 210, 125, 0.2)" strokeWidth="0.5" />

                {/* Large Center Gear */}
                <Gear x={200} y={200} size={160} teeth={24} duration={20} clockwise={true} />
                <circle cx="200" cy="200" r="20" fill="none" stroke="#f1d27d" strokeWidth="1" opacity="0.3" />

                {/* Second Gear - Top Right */}
                <Gear x={280} y={150} size={100} teeth={16} duration={12.5} clockwise={false} opacity={0.6} />
                <line x1="200" x2="280" y1="200" y2="150" stroke="rgba(241, 210, 125, 0.1)" strokeWidth="0.5" />

                {/* Third Gear - Bottom Left */}
                <Gear x={130} y={270} size={80} teeth={12} duration={10} clockwise={false} opacity={0.6} />

                {/* Balance Wheel Animation */}
                <motion.g
                    initial={{ rotate: -30 }}
                    animate={{ rotate: 30 }}
                    transition={{
                        duration: 0.4,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut"
                    }}
                    style={{ originX: '200px', originY: '200px' }}
                >
                    {/* Escape Wheel / Balance Wheel Hub */}
                    <circle cx="200" cy="200" r="10" fill="none" stroke="#f1d27d" strokeWidth="2" filter="url(#glow)" />
                    <line x1="200" y1="180" x2="200" y2="220" stroke="#f1d27d" strokeWidth="1" />
                    <line x1="180" y1="200" x2="220" y2="200" stroke="#f1d27d" strokeWidth="1" />
                </motion.g>

                {/* "Jewels" (Rubies) */}
                <circle cx="200" cy="200" r="4" fill="url(#jewelGradient)" filter="url(#glow)">
                    <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="280" cy="150" r="3" fill="url(#jewelGradient)" opacity="0.7" />
                <circle cx="130" cy="270" r="3" fill="url(#jewelGradient)" opacity="0.7" />

                {/* Bridges and Technical Lines */}
                <path d="M 50,200 Q 200,50 350,200" fill="none" stroke="rgba(241, 210, 125, 0.1)" strokeWidth="0.5" />
                <path d="M 50,200 Q 200,350 350,200" fill="none" stroke="rgba(241, 210, 125, 0.1)" strokeWidth="0.5" />
            </svg>

            {/* Floating technical annotations */}
            <div style={{
                position: 'absolute',
                bottom: '20px',
                right: '25px',
                fontFamily: 'monospace',
                fontSize: '10px',
                color: 'rgba(241, 210, 125, 0.4)',
                letterSpacing: '2px',
                textTransform: 'uppercase'
            }}>
                Caliber RM-001 <br />
                21,600 vph
            </div>
        </div>
    );
};

export default WatchMovement;
