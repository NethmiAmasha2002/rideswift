import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import DriversPage from './pages/DriversPage';
import BookingPage from './pages/BookingPage';
import BookingsListPage from './pages/BookingsListPage';
import './index.css';

const NAV = [
  { id: 'drivers', label: 'Drivers', icon: '🚗' },
  { id: 'book', label: 'Book a Ride', icon: '✚' },
  { id: 'bookings', label: 'My Bookings', icon: '📋' },
];

export default function App() {
  const [active, setActive] = useState('book');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Toaster position="top-right" toastOptions={{ style: { background: 'var(--bg-card2)', color: 'var(--text)', border: '1px solid var(--border)', fontFamily: "'DM Sans', sans-serif" } }} />

      <header style={{ borderBottom: '1px solid var(--border)', background: 'rgba(10,10,15,0.9)', backdropFilter: 'blur(20px)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, var(--accent), #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚡</div>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 20, letterSpacing: '-0.3px' }}>RideSwift</span>
          </div>
          <nav style={{ display: 'flex', gap: 4 }}>
            {NAV.map(n => (
              <button key={n.id} onClick={() => setActive(n.id)} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 500, fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s', background: active === n.id ? 'var(--accent-glow)' : 'transparent', color: active === n.id ? 'var(--accent-light)' : 'var(--text-dim)', outline: active === n.id ? '1px solid rgba(124,106,247,0.3)' : 'none' }}>
                <span>{n.icon}</span><span>{n.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
        {active === 'drivers' && <DriversPage />}
        {active === 'book' && <BookingPage onBooked={() => setActive('bookings')} />}
        {active === 'bookings' && <BookingsListPage />}
      </main>
    </div>
  );
}
