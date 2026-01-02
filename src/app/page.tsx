'use client';

import { useState, useEffect } from 'react';
import { getDemo, getDemoByName } from '@/lib/api';
import { DemoResponse } from '@/types/api';

export default function Home() {
  const [data, setData] = useState<DemoResponse | null>(null);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDemo = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getDemo();
      setData(response);
    } catch (err) {
      setError('Failed to connect to backend. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const fetchDemoByName = async () => {
    if (!name.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const response = await getDemoByName(name);
      setData(response);
    } catch (err) {
      setError('Failed to connect to backend. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDemo();
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center gap-8 py-16 px-8 bg-white dark:bg-black">
        <h1 className="text-3xl font-bold text-black dark:text-white">
          Frontend + Backend Demo
        </h1>

        <div className="w-full max-w-md p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold mb-4 text-black dark:text-white">
            API Response
          </h2>

          {loading && (
            <p className="text-zinc-500">Loading...</p>
          )}

          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          {data && !loading && (
            <div className="space-y-2">
              <p className="text-black dark:text-white">
                <span className="font-medium">Message:</span> {data.message}
              </p>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                <span className="font-medium">Status:</span> {data.status}
              </p>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                <span className="font-medium">Timestamp:</span> {data.timestamp}
              </p>
            </div>
          )}
        </div>

        <div className="w-full max-w-md space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="flex-1 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyDown={(e) => e.key === 'Enter' && fetchDemoByName()}
            />
            <button
              onClick={fetchDemoByName}
              disabled={loading || !name.trim()}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Greet
            </button>
          </div>

          <button
            onClick={fetchDemo}
            disabled={loading}
            className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-black dark:text-white font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50 transition-colors"
          >
            Refresh Default Message
          </button>
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center">
          Backend: <code className="bg-zinc-200 dark:bg-zinc-800 px-2 py-1 rounded">http://localhost:8080</code>
        </p>
      </main>
    </div>
  );
}
