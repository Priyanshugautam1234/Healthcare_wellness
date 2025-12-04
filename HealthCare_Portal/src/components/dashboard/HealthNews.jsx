import React, { useEffect, useState } from 'react';
import { ShieldAlert, ThermometerSnowflake, BrainCircuit } from 'lucide-react';

const iconMap = {
    ShieldAlert: ShieldAlert,
    ThermometerSnowflake: ThermometerSnowflake,
    BrainCircuit: BrainCircuit
};

const HealthNews = () => {
    const [newsItems, setNewsItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const response = await fetch('http://localhost:5002/api/news');
                if (!response.ok) {
                    throw new Error('Failed to fetch news');
                }
                const data = await response.json();
                setNewsItems(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, []);

    if (loading) return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading health updates...</div>;
    if (error) return <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>Error: {error}</div>;

    return (
        <div style={{ marginTop: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem', color: '#1f2937' }}>Latest Health Information</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {newsItems.map((item) => {
                    const IconComponent = iconMap[item.iconName] || ShieldAlert;
                    return (
                        <div key={item.id} style={{
                            padding: '1.5rem',
                            borderRadius: '0.5rem',
                            backgroundColor: 'white',
                            border: '1px solid #e5e7eb',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{
                                    padding: '0.5rem',
                                    borderRadius: '0.375rem',
                                    backgroundColor: item.bg,
                                    color: item.color
                                }}>
                                    <IconComponent size={24} />
                                </div>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#374151' }}>{item.title}</h3>
                            </div>
                            <p style={{ color: '#4b5563', lineHeight: '1.5' }}>
                                {item.content}
                            </p>
                            <button style={{
                                marginTop: 'auto',
                                color: '#2563eb',
                                fontWeight: '500',
                                textAlign: 'left',
                                background: 'none',
                                border: 'none',
                                padding: 0,
                                cursor: 'pointer'
                            }}>
                                Read more &rarr;
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default HealthNews;
