import React, { useMemo } from 'react';
import Balloon from './Balloon';

const Sky = ({ messages, onBalloonClick }) => {
    // We want to persist the random position for a message as long as it exists in the list.
    // Ideally, 'messages' from server has a fixed order or we key by ID.

    return (
        <div className="sky-container" style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            overflow: 'hidden'
        }}>
            {messages.map((msg, index) => (
                <Balloon
                    key={msg._id || index}
                    message={msg}
                    onClick={onBalloonClick}
                    index={index}
                />
            ))}
        </div>
    );
};

export default Sky;
