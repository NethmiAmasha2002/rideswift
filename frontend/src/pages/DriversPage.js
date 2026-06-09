import React, { useEffect, useState } from 'react';
import { driverAPI } from '../api';
import toast from 'react-hot-toast';

const STATUS_COLORS = {
  AVAILABLE: { bg: 'var(--green-dim)', color: 'var(--green)', dot: '#22d3a8' },
  BUSY: { bg: 'rgba(251,191,36,0.1)', color: 'var(--yellow)', dot: '#fbbf24' },
  OFFLINE: { bg: 'rgba(107,107,136,0.12)', color: 'var(--text-dim)', dot: '#6b6b88' },
};

const VEHICLE_ICONS = { Sedan: '🚗', SUV: '🚙', Hatchback: '🚘' };

export default function DriversPage() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = async () => {
    try {
      setLoading(true);
      const res = await driverAPI.getAll();
      setDrivers(res.data);
    } catch {
      toast.error('Failed to load drivers');
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (driver) => {
    const next = driver.availabilityStatus === 'AVAILABLE' ? 'OFFLINE' : 'AVAILABLE';
    try {
      await driverAPI.updateAvailability(driver.id, next);
      toast.success(`${driver.name} is now ${next.toLowerCase()}`);
      fetchDrivers();
    } catch {
      toast.error('Update failed');
    }
  };

  const filtered = filter === 'ALL' ? drivers : drivers.filter(d => d.availabilityStatus === filter);

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 8 }}>
          Driver Fleet
        </h1>
        <p style={{ color: 'var(--text-dim)', fontSize: 15 }}>
          {drivers.filter(d => d.availabilityStatus === 'AVAILABLE').length} of {drivers.length} drivers available
        </p>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
        {['ALL', 'AVAILABLE', 'BUSY', 'OFFLINE'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '6px 16px', borderRadius: 20, border: '1px solid',
            cursor: 'pointer', fontSize: 13, fontWeight: 500, fontFamily: "'DM Sans', sans-serif",
            transition: 'all 0.2s',
            borderColor: filter === f ? 'var(--accent)' : 'var(--border)',
            background: filter === f ? 'var(--accent-glow)' : 'transparent',
            color: filter === f ? 'var(--accent-light)' : 'var(--text-dim)',
          }}>
            {f === 'ALL' ? `All (${drivers.length})` : `${f.charAt(0) + f.slice(1).toLowerCase()} (${drivers.filter(d => d.availabilityStatus === f).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 80, color: 'var(--text-dim)' }}>Loading drivers…</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {filtered.map(driver => {
            const sc = STATUS_COLORS[driver.availabilityStatus];
            return (
              <div key={driver.id} style={{
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: 16, padding: 24, transition: 'border-color 0.2s',
              }}>
                {/* Top row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: 12,
                      background: 'var(--bg-card2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
                    }}>
                      {VEHICLE_ICONS[driver.vehicleType] || '🚗'}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 16, fontFamily: 'Syne, sans-serif' }}>{driver.name}</div>
                      <div style={{ color: 'var(--text-dim)', fontSize: 13 }}>{driver.vehicleType}</div>
                    </div>
                  </div>
                  {/* Status badge */}
                  <span style={{
                    background: sc.bg, color: sc.color,
                    padding: '4px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                    display: 'flex', alignItems: 'center', gap: 5,
                  }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: sc.dot, display: 'inline-block' }} />
                    {driver.availabilityStatus}
                  </span>
                </div>

                {/* Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
                  <Row label="Vehicle No." value={driver.vehicleNumber} />
                  <Row label="Phone" value={driver.phone} />
                  <Row label="Rating" value={`⭐ ${driver.rating}`} />
                </div>

                {/* Toggle button */}
                <button onClick={() => toggleStatus(driver)} style={{
                  width: '100%', padding: '10px', borderRadius: 10,
                  border: '1px solid var(--border)', background: 'var(--bg-card2)',
                  color: 'var(--text-dim)', fontSize: 13, fontWeight: 500,
                  cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                  transition: 'all 0.2s',
                }}>
                  {driver.availabilityStatus === 'AVAILABLE' ? 'Set Offline' : 'Set Available'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
      <span style={{ color: 'var(--text-dim)' }}>{label}</span>
      <span style={{ color: 'var(--text)', fontWeight: 500 }}>{value}</span>
    </div>
  );
}
