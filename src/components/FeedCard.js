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

            <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                {!summary && (
                    <div style={{
                        display: 'inline-flex',
                        backgroundColor: 'var(--bg-secondary)',
                        borderRadius: '0.5rem',
                        padding: '0.25rem',
                        gap: '0.25rem'
                    }}>
                        <button
                            onClick={() => handleSummarize(50)}
                            disabled={loading}
                            style={{
                                padding: '0.4rem 0.8rem',
                                fontSize: '0.8rem',
                                border: 'none',
                                borderRadius: '0.375rem',
                                backgroundColor: 'transparent',
                                color: 'var(--text-primary)',
                                cursor: loading ? 'default' : 'pointer',
                                fontWeight: '500',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => {
                                if (!loading) {
                                    e.target.style.backgroundColor = 'var(--accent)';
                                    e.target.style.color = 'white';
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = 'transparent';
                                e.target.style.color = 'var(--text-primary)';
                            }}
                        >
                            {loading ? '...' : '✨ Brief'}
                        </button>
                        <button
                            onClick={() => handleSummarize(150)}
                            disabled={loading}
                            style={{
                                padding: '0.4rem 0.8rem',
                                fontSize: '0.8rem',
                                border: 'none',
                                borderRadius: '0.375rem',
                                backgroundColor: 'transparent',
                                color: 'var(--text-primary)',
                                cursor: loading ? 'default' : 'pointer',
                                fontWeight: '500',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => {
                                if (!loading) {
                                    e.target.style.backgroundColor = 'var(--accent)';
                                    e.target.style.color = 'white';
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = 'transparent';
                                e.target.style.color = 'var(--text-primary)';
                            }}
                        >
                            {loading ? '...' : '✨ Standard'}
                        </button>
                        <button
                            onClick={() => handleSummarize(300)}
                            disabled={loading}
                            style={{
                                padding: '0.4rem 0.8rem',
                                fontSize: '0.8rem',
                                border: 'none',
                                borderRadius: '0.375rem',
                                backgroundColor: 'transparent',
                                color: 'var(--text-primary)',
                                cursor: loading ? 'default' : 'pointer',
                                fontWeight: '500',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => {
                                if (!loading) {
                                    e.target.style.backgroundColor = 'var(--accent)';
                                    e.target.style.color = 'white';
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = 'transparent';
                                e.target.style.color = 'var(--text-primary)';
                            }}
                        >
                            {loading ? '...' : '✨ Detailed'}
                        </button>
                    </div>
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
                    style={{
                        fontSize: '0.8rem',
                        marginLeft: 'auto',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        pointerEvents: 'auto'
                    }}
                >
                    Open Full Article &rarr;
                </a>
            </div>
        </div>
    );
}
