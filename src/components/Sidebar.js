'use client';

import { useState } from 'react';
import { recommendedFeeds } from '../lib/recommendedFeeds';

export default function Sidebar({ feeds, onAddFeed, onRemoveFeed }) {
    const [url, setUrl] = useState('');
    const [showRecommended, setShowRecommended] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (url) {
            onAddFeed(url);
            setUrl('');
        }
    };

    const isSubscribed = (feedUrl) => {
        return feeds.some(f => f.url === feedUrl);
    };

    const handleToggleFeed = (feedUrl) => {
        if (isSubscribed(feedUrl)) {
            onRemoveFeed(feedUrl);
        } else {
            onAddFeed(feedUrl);
        }
    };

    return (
        <aside style={{
            padding: '1rem',
            borderRight: '1px solid var(--border)',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            overflowY: 'auto'
        }}>
            <div>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1rem' }}>Subscriptions</h2>
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                    <input
                        type="url"
                        placeholder="RSS URL..."
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        required
                        style={{
                            flex: 1,
                            padding: '0.5rem',
                            borderRadius: '0.375rem',
                            border: '1px solid var(--border)',
                            backgroundColor: 'var(--bg-card)',
                            color: 'var(--text-primary)'
                        }}
                    />
                    <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem' }}>
                        +
                    </button>
                </form>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {feeds.map((feed, index) => (
                        <li key={index} style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '0.5rem',
                            backgroundColor: 'var(--bg-secondary)',
                            borderRadius: '0.375rem',
                            fontSize: '0.9rem'
                        }}>
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '180px' }}>
                                {feed.title || feed.url}
                            </span>
                            <button
                                onClick={() => onRemoveFeed(feed.url)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--text-secondary)',
                                    cursor: 'pointer',
                                    fontSize: '1.2rem',
                                    lineHeight: 1
                                }}
                                aria-label="Remove feed"
                            >
                                &times;
                            </button>
                        </li>
                    ))}
                    {feeds.length === 0 && (
                        <li style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontStyle: 'italic' }}>
                            No subscriptions yet.
                        </li>
                    )}
                </ul>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <button
                    onClick={() => setShowRecommended(!showRecommended)}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--accent)',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        width: '100%'
                    }}
                >
                    {showRecommended ? '▼' : '▶'} Recommended Feeds
                </button>

                {showRecommended && (
                    <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {recommendedFeeds.map((category) => (
                            <div key={category.category}>
                                <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    {category.category}
                                </h4>
                                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                    {category.items.map((item) => (
                                        <li key={item.url} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                                            <input
                                                type="checkbox"
                                                id={`rec-${item.url}`}
                                                checked={isSubscribed(item.url)}
                                                onChange={() => handleToggleFeed(item.url)}
                                                style={{ cursor: 'pointer' }}
                                            />
                                            <label htmlFor={`rec-${item.url}`} style={{ cursor: 'pointer', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {item.title}
                                            </label>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div style={{ marginTop: 'auto', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <p>Gist v1.0</p>
            </div>
        </aside>
    );
}
