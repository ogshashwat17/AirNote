import React from 'react';

const Viewer = ({ message, onClose }) => {
    // Format date
    const dateStr = new Date(message.timestamp).toLocaleString();

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div style={{
                    fontSize: '1.2rem',
                    fontWeight: '400',
                    marginBottom: '1.5rem',
                    lineHeight: '1.5',
                    color: '#333',
                    background: 'white',
                    padding: '1rem',
                    borderRadius: '10px',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    {message.content}
                </div>
                <div style={{ fontSize: '0.8rem', opacity: 0.6, marginBottom: '1rem', color: '#333' }}>
                    Sent on {dateStr}
                </div>
                <button
                    onClick={onClose}
                    style={{
                        background: 'transparent',
                        border: '1px solid #333',
                        color: '#333',
                        padding: '8px 24px',
                        borderRadius: '20px',
                        cursor: 'pointer'
                    }}
                >
                    Close
                </button>
            </div>
        </div>
    );
};

export default Viewer;
