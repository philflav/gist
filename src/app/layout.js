import '../styles/globals.css';
import ThemeToggle from '../components/ThemeToggle';

export const metadata = {
    title: 'Gist: Newsfeed',
    description: 'Premium RSS Reader with AI Summaries',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <nav style={{
                    padding: '1rem',
                    borderBottom: '1px solid var(--border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: 'var(--bg-card)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '-0.02em' }}>Gist</h1>
                        <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Newsfeed</span>
                    </div>
                    <ThemeToggle />
                </nav>
                <main className="container" style={{ padding: '2rem 1rem' }}>
                    {children}
                </main>
            </body>
        </html>
    );
}
