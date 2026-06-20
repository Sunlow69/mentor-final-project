import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
    const [health, setHealth] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('/api/health')
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }

                return response.json();
            })
            .then((data) => setHealth(data))
            .catch((err) => setError(err.message));
    }, []);

    return (
        <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
            <div className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-900/80 p-6 md:p-8 shadow-xl">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-400">Laravel + React</p>
                <h1 className="mt-2 text-3xl font-semibold md:text-4xl">React frontend connected to Laravel API</h1>
                <p className="mt-3 text-slate-300">
                    This page is rendered by React and fetches data from <code>/api/health</code>.
                </p>

                <div className="mt-6 rounded-lg border border-slate-700 bg-slate-950 p-4">
                    {error ? (
                        <p className="text-red-400">Error: {error}</p>
                    ) : health ? (
                        <pre className="overflow-auto text-sm text-emerald-300">
                            {JSON.stringify(health, null, 2)}
                        </pre>
                    ) : (
                        <p className="text-slate-400">Loading API response...</p>
                    )}
                </div>
            </div>
        </main>
    );
}

createRoot(document.getElementById('app')).render(<App />);
