import React from 'react'
import Dashboard from './components/Dashboard'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      <div className="p-4 text-center">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold">Crypto Dashboard</h1>
        </header>
        <Dashboard />
      </div>
    </div>
  );
}
