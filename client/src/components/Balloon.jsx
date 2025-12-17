import React, { useMemo } from 'react';

// Simple SVG Balloon
const BalloonSVG = ({ color }) => (
    <svg viewBox="0 0 100 140" className="balloon-svg" fill={color} style={{ overflow: 'visible' }}>
        {/* Balloon Body */}
        <path d="M50 0 C22.4 0 0 22.4 0 50 C0 70 20 90 45 98 L45 110 L55 110 L55 98 C80 90 100 70 100 50 C100 22.4 77.6 0 50 0 Z" />
        <path d="M45 110 L45 120 L55 120 L55 110 Z" fill="#555" />
        {/* Basket */}
        <rect x="42" y="120" width="16" height="12" rx="2" fill="#8B4513" />
        {/* Hanging Envelope - 4x Size */}
        <g transform="translate(30, 140) rotate(-5) scale(4)">
            <rect x="0" y="0" width="16" height="10" fill="#fff" stroke="#ccc" strokeWidth="0.5" />
            <path d="M0 0 L8 6 L16 0" fill="none" stroke="#ccc" strokeWidth="0.5" />
        </g>
        <line x1="50" y1="132" x2="50" y2="135" stroke="#8B4513" strokeWidth="1" />
    </svg>
);

const Balloon = ({ message, onClick, index }) => {
    // Randomize characteristics based on ID or Index to be consistent across renders
    // In a real app, maybe store this in state or calculate hash of ID.
    const style = useMemo(() => {
        const randomSeed = message._id ? message._id.charCodeAt(message._id.length - 1) : index;
        const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#1a535c', '#ff9f1c', '#ff006e', '#8338ec', '#3a86ff'];

        // Pseudo-random based on seed
        const r = (seed) => {
            const x = Math.sin(seed++) * 10000;
            return x - Math.floor(x);
        };

        // SLOWER MOTION: Increased duration from 10-30s to 30-60s
        const leftPos = Math.floor(r(randomSeed) * 90); // 0 to 90%
        const animDuration = 30 + Math.floor(r(randomSeed + 1) * 30); // 30-60s
        const animDelay = Math.floor(r(randomSeed + 2) * -30); // start mid-flight if needed, or negative check
        const scale = 0.8 + r(randomSeed + 3) * 0.4; // 0.8-1.2 size
        const color = colors[Math.floor(r(randomSeed + 4) * colors.length)];
        const drift = Math.floor(r(randomSeed + 5) * 40 - 20) + 'px'; // -20 to 20px drift

        return {
            left: `${leftPos}%`,
            animation: `floatUp ${animDuration}s linear infinite`,
            animationDelay: `${animDelay}s`,
            transform: `scale(${scale})`,
            color: color,
            '--drift': drift
        };
    }, [message._id, index]);

    return (
        <div
            className="balloon"
            style={style}
            onClick={() => onClick(message)}
            title="Click to read!"
        >
            <BalloonSVG color={style.color} />
            {/* Optional: Show snippet? No, user wants anonymous hidden till click */}
        </div>
    );
};

export default Balloon;
