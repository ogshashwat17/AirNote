import React, { useState } from 'react';

const Composer = ({ onClose, onPost }) => {
    const [text, setText] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        setSubmitting(true);
        try {
            await onPost(text);
            // close handled by parent on success
        } catch (err) {
            setSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h2>Write a Note</h2>
                <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
                    <textarea
                        value={text}
                        onChange={e => setText(e.target.value)}
                        placeholder="Type your message here..."
                        maxLength={280}
                        rows={5}
                        style={{
                            width: '100%',
                            padding: '10px',
                            borderRadius: '10px',
                            border: 'none',
                            resize: 'none',
                            marginBottom: '1rem',
                            fontFamily: 'inherit'
                        }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>
                            {text.length}/280
                        </span>
                        <button
                            type="submit"
                            disabled={submitting}
                            style={{
                                background: '#ff7e5f',
                                color: 'white',
                                border: 'none',
                                padding: '10px 20px',
                                borderRadius: '20px',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}
                        >
                            {submitting ? 'Flying...' : 'Release Balloon'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Composer;
