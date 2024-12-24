import React, { FC, CSSProperties } from 'react';

interface NeonCardProps {
    children: React.ReactNode; // Typisierung für Kinder
}

const NeonCard: FC<NeonCardProps> = ({ children }) => {
    const containerStyle: CSSProperties = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#ffffff', // Hintergrundfarbe für Kontrast
        margin: 0,
    };

    const cardStyle: CSSProperties = {
        position: 'relative',
        padding: '20px',
        borderRadius: '10px',

        backgroundColor: '#ffff', // Dunkler Hintergrund
        color: '#b1a7a6',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif',
        overflow: 'hidden',
        boxShadow: '0 0 5px #aaaaaa, 0 0 10px #aaaaaa, 0 0 20px #aaaaaa, 0 0 40px #aaaaaa',
    };

    const neonEffectStyle: CSSProperties = {
        content: '""',
        position: 'absolute',
        top: '-10px',
        left: '-10px',
        right: '-10px',
        bottom: '-10px',
        borderRadius: '12px',
        background: 'linear-gradient(45deg, rgba(170, 170, 170, 0.6), rgba(200, 200, 200, 0.6))',
        zIndex: '-1',
        filter: 'blur(15px)',
    };

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                <div style={neonEffectStyle}></div>
                        {children}
            </div>
        </div>

    );
};

export default NeonCard;
