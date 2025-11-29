'use client';

import { useState } from 'react';
import { getSummary } from '../app/actions';

export default function FeedCard({ item, feedTitle }) {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSummarize = async (maxWords) => {
        if (summary) return;
        setLoading(true);
        try {
            // Summarize contentSnippet or content
            const textToSummarize = item.contentSnippet || item.content || item.title;
            // Truncate to avoid token limits if necessary, though local models usually handle a bit.
            // Let's take first 2000 chars safely.
            const truncated = textToSummarize.substring(0, 2000);

            const result = await getSummary(truncated, maxWords);
            setSummary(result);
        } catch (err) {
            console.error(err);
            setSummary('Failed to load summary.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                {feedTitle} • {new Date(item.pubDate).toLocaleDateString()}
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', lineHeight: '1.4' }}>
                <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                    {item.title}
                </a>
            </h3>

            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                {item.contentSnippet?.substring(0, 200) || 'No preview available.'}...
            </p>

            {summary && (
                <div style={{
                    backgroundColor: 'var(--bg-secondary)',
                    padding: '1rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.9rem',
                    borderLeft: '4px solid var(--accent)'
                }}>
                    <strong>✨ AI Summary:</strong> {summary}
                </div>
            )}

            <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {!summary && (
                    <>
                        <button
                            onClick={() => handleSummarize(100)}
                            disabled={loading}
                            className="btn btn-primary"
                            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
                        >
                            {loading ? '...' : '✨ Short (100w)'}
                        </button>
                        <button
                            onClick={() => handleSummarize(400)}
                            disabled={loading}
                            className="btn btn-primary"
                            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem', opacity: 0.9 }}
                        >
                            {loading ? '...' : '✨ Long (400w)'}
                        </button>
                    </>
                )}
                {summary && (
                    <button disabled className="btn btn-ghost" style={{ fontSize: '0.8rem', cursor: 'default' }}>
                        ✓ Summarized
                    </button>
                )}
                <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                    style={{ fontSize: '0.8rem', marginLeft: 'auto' }}
                >
                    Read Article &rarr;
                </a>
            </div>
        </div>
    );
}
