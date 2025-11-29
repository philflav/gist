'use client';

import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import FeedCard from '../components/FeedCard';
import { getFeed } from './actions';

export default function Home() {
    const [feeds, setFeeds] = useState([]);
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(false);

    // Load feeds from localStorage on mount
    useEffect(() => {
        const savedFeeds = JSON.parse(localStorage.getItem('feeds') || '[]');
        setFeeds(savedFeeds);
        if (savedFeeds.length > 0) {
            refreshFeeds(savedFeeds);
        }
    }, []);

    const refreshFeeds = async (currentFeeds) => {
        setLoading(true);
        const allStories = [];

        await Promise.all(currentFeeds.map(async (feed) => {
            const data = await getFeed(feed.url);
            if (data) {
                // Update feed title if missing
                if (!feed.title && data.title) {
                    feed.title = data.title;
                }

                data.items.forEach(item => {
                    allStories.push({
                        ...item,
                        feedTitle: data.title,
                        feedUrl: feed.url,
                        // Normalize date
                        timestamp: new Date(item.pubDate).getTime()
                    });
                });
            }
        }));

        // Sort by newest
        allStories.sort((a, b) => b.timestamp - a.timestamp);
        setStories(allStories);

        // Update titles in localStorage
        localStorage.setItem('feeds', JSON.stringify(currentFeeds));
        setFeeds([...currentFeeds]); // Trigger re-render
        setLoading(false);
    };

    const handleAddFeed = async (url) => {
        if (feeds.some(f => f.url === url)) return;

        // Fetch feed data to get the actual title
        const data = await getFeed(url);
        const feedTitle = data?.title || url;

        const newFeeds = [...feeds, { url, title: feedTitle }];
        setFeeds(newFeeds);
        localStorage.setItem('feeds', JSON.stringify(newFeeds));

        await refreshFeeds(newFeeds);
    };

    const handleRemoveFeed = (url) => {
        const newFeeds = feeds.filter(f => f.url !== url);
        setFeeds(newFeeds);
        localStorage.setItem('feeds', JSON.stringify(newFeeds));

        // Filter stories
        setStories(stories.filter(s => s.feedUrl !== url));
    };

    return (
        <div className="layout-grid">
            <Sidebar
                feeds={feeds}
                onAddFeed={handleAddFeed}
                onRemoveFeed={handleRemoveFeed}
            />

            <div style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Latest Stories</h2>
                    <button
                        onClick={() => refreshFeeds(feeds)}
                        className="btn btn-ghost"
                        disabled={loading}
                    >
                        {loading ? 'Refreshing...' : '🔄 Refresh'}
                    </button>
                </div>

                {loading && stories.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                        Loading your feeds...
                    </div>
                ) : stories.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)', border: '2px dashed var(--border)', borderRadius: '1rem' }}>
                        <h3>No stories found</h3>
                        <p>Add some RSS feeds in the sidebar to get started!</p>
                        <p style={{ fontSize: '0.8rem', marginTop: '1rem' }}>Try: https://feeds.bbci.co.uk/news/rss.xml</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        {stories.map((story, index) => (
                            <FeedCard key={`${story.feedUrl}-${story.guid || index}`} item={story} feedTitle={story.feedTitle} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
