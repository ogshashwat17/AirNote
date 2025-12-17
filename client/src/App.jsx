import { useState, useEffect } from 'react'
import axios from 'axios'
import Sky from './components/Sky'
import Composer from './components/Composer'
import Viewer from './components/Viewer'

function App() {
    const [messages, setMessages] = useState([]);
    const [isComposing, setIsComposing] = useState(false);
    const [viewingMessage, setViewingMessage] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchMessages = async () => {
        try {
            const res = await axios.get('/api/messages');
            setMessages(res.data);
            if (res.data.length > 0 && loading) {
                console.log(`Loaded ${res.data.length} balloons.`);
            }
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch messages", err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
        const interval = setInterval(fetchMessages, 10000); // Poll every 10s
        return () => clearInterval(interval);
    }, []);

    const handlePost = async (content) => {
        try {
            await axios.post('/api/messages', { content });
            await fetchMessages(); // Refresh immediately
            setIsComposing(false);
        } catch (err) {
            if (err.response?.data?.error === 'toxic') {
                alert("Your message was detected as toxic/inappropriate.");
            } else {
                console.error("Post Error Details:", err.response || err);
                alert("Failed to post message. " + (err.response?.data?.message || err.message));
            }
            throw err; // Let composer handle UI reset if needed
        }
    };

    return (
        <div className="app-container">
            {loading && messages.length === 0 && <div className="loading">Loading Sky...</div>}

            <Sky messages={messages} onBalloonClick={setViewingMessage} />

            <button className="compose-btn" onClick={() => setIsComposing(true)}>+</button>

            {isComposing && (
                <Composer onClose={() => setIsComposing(false)} onPost={handlePost} />
            )}

            {viewingMessage && (
                <Viewer message={viewingMessage} onClose={() => setViewingMessage(null)} />
            )}
        </div>
    )
}

export default App
