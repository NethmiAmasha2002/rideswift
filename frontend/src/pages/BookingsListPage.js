import React, { useEffect, useState } from 'react';
import { bookingAPI } from '../api';
import toast from 'react-hot-toast';

const STATUS_STYLES = {
  PENDING:     { bg: 'rgba(107,107,136,0.12)', color: '#8888aa' },
  CONFIRMED:   { bg: 'rgba(124,106,247,0.12)', color: '#a89ef9' },
  IN_PROGRESS: { bg: 'rgba(251,191,36,0.10)', color: '#fbbf24' },
  COMPLETED:   { bg: 'rgba(34,211,168,0.10)', color: '#22d3a8' },
  CANCELLED:   { bg: 'rgba(248,113,113,0.10)', color: '#f87171' },
};

export default function BookingsListPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await bookingAPI.getAll();
      setBookings(res.data.reverse()); // newest first
    } catch {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await bookingAPI.updateStatus(id, status);
      toast.success(`Booking updated to ${status.toLowerCase()}`);
      fetchBookings();
    } catch {
      toast.error('Update failed');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: 80, color: 'var(--text-dim)' }}>Loading bookings…</div>;

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 8 }}>All Bookings</h1>
        <p style={{ color: 'var(--text-dim)', fontSize: 15 }}>{bookings.length} total bookings</p>
      </div>

      {bookings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 80, color: 'var(--text-dim)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
          <p>No bookings yet. Book your first ride!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {bookings.map(b => {
            const ss = STATUS_STYLES[b.status] || STATUS_STYLES.PENDING;
            const isOpen = expanded === b.id;
            return (
              <div key={b.id} style={{
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: 16, overflow: 'hidden', transition: 'border-color 0.2s',
              }}>
                {/* Header row */}
                <div
                  onClick={() => setExpanded(isOpen ? null : b.id)}
                  style={{
                    padding: '18px 24px', display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between', cursor: 'pointer', gap: 16,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--text-dim)', fontSize: 13 }}>
                      #{b.id}
                    </span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{b.riderName}</div>
                      <div style={{ color: 'var(--text-dim)', fontSize: 12, marginTop: 2 }}>
                        {b.pickupLocation} → {b.dropoffLocation}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{
                      background: ss.bg, color: ss.color,
                      padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                    }}>{b.status}</span>
                    <span style={{ color: 'var(--text-dim)', fontSize: 16 }}>{isOpen ? '▲' : '▼'}</span>
                  </div>
                </div>

                {/* Expanded details */}
                {isOpen && (
                  <div style={{ borderTop: '1px solid var(--border)', padding: '20px 24px', background: 'var(--bg-card2)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                      <Detail label="Driver" value={b.assignedDriver?.name || 'Unassigned'} />
                      <Detail label="Vehicle" value={b.assignedDriver ? `${b.assignedDriver.vehicleType} · ${b.assignedDriver.vehicleNumber}` : '—'} />
                      <Detail label="Est. Fare" value={b.estimatedFare ? `LKR ${b.estimatedFare.toFixed(2)}` : '—'} />
                      <Detail label="Driver Rating" value={b.assignedDriver ? `⭐ ${b.assignedDriver.rating}` : '—'} />
                    </div>

                    {/* Status actions */}
                    {b.status !== 'COMPLETED' && b.status !== 'CANCELLED' && (
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <ActionLabel>Update:</ActionLabel>
                        {b.status !== 'IN_PROGRESS' && (
                          <ActionBtn onClick={() => updateStatus(b.id, 'IN_PROGRESS')} color="#fbbf24">In Progress</ActionBtn>
                        )}
                        <ActionBtn onClick={() => updateStatus(b.id, 'COMPLETED')} color="var(--green)">Complete</ActionBtn>
                        <ActionBtn onClick={() => updateStatus(b.id, 'CANCELLED')} color="var(--red)">Cancel</ActionBtn>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 500 }}>{value}</div>
    </div>
  );
}

function ActionLabel({ children }) {
  return <span style={{ fontSize: 13, color: 'var(--text-dim)', alignSelf: 'center' }}>{children}</span>;
}

function ActionBtn({ onClick, color, children }) {
  return (
    <button onClick={onClick} style={{
      padding: '6px 14px', borderRadius: 8, border: `1px solid ${color}`,
      background: 'transparent', color: color, fontSize: 13, fontWeight: 500,
      cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s',
    }}>
      {children}
    </button>
  );
}
