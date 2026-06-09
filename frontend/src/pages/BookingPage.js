import React, { useEffect, useState } from 'react';
import { driverAPI, bookingAPI } from '../api';
import toast from 'react-hot-toast';

export default function BookingPage({ onBooked }) {
  const [availableCount, setAvailableCount] = useState(0);
  const [form, setForm] = useState({ riderName: '', pickupLocation: '', dropoffLocation: '' });
  const [loading, setLoading] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    driverAPI.getAvailable().then(r => setAvailableCount(r.data.length)).catch(() => {});
  }, []);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.riderName || !form.pickupLocation || !form.dropoffLocation) {
      toast.error('Please fill all fields');
      return;
    }
    try {
      setLoading(true);
      const res = await bookingAPI.create(form);
      setConfirmation(res.data);
      toast.success('Ride booked successfully!');
    } catch (err) {
      const msg = err.response?.data?.error || 'Booking failed';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (confirmation) {
    return <ConfirmationCard booking={confirmation} onViewAll={onBooked} onNew={() => { setConfirmation(null); setForm({ riderName: '', pickupLocation: '', dropoffLocation: '' }); }} />;
  }

  return (
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
      {/* Hero */}
      <div style={{ marginBottom: 40, textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>⚡</div>
        <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 10 }}>
          Book Your Ride
        </h1>
        <p style={{ color: 'var(--text-dim)', fontSize: 15 }}>
          {availableCount > 0
            ? <span><span style={{ color: 'var(--green)', fontWeight: 600 }}>{availableCount} drivers</span> ready near you</span>
            : 'Checking driver availability…'}
        </p>
      </div>

      {/* Form */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, padding: 32 }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Field label="Your Name" name="riderName" value={form.riderName} onChange={handleChange} placeholder="e.g. Pranavan S" icon="👤" />
          <Field label="Pickup Location" name="pickupLocation" value={form.pickupLocation} onChange={handleChange} placeholder="e.g. Colombo Fort" icon="📍" />
          <Field label="Drop-off Location" name="dropoffLocation" value={form.dropoffLocation} onChange={handleChange} placeholder="e.g. Kandy City" icon="🏁" />

          <button type="submit" disabled={loading} style={{
            marginTop: 8, padding: '14px', borderRadius: 12, border: 'none',
            background: loading ? 'var(--border)' : 'linear-gradient(135deg, var(--accent), #a855f7)',
            color: '#fff', fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
            fontFamily: "'DM Sans', sans-serif", letterSpacing: '0.2px',
            transition: 'opacity 0.2s', opacity: loading ? 0.7 : 1,
          }}>
            {loading ? 'Finding driver…' : 'Book Ride →'}
          </button>
        </form>
      </div>

      {/* Info strip */}
      <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
        {['Auto driver assignment', 'Real-time confirmation', 'Instant fare estimate'].map(t => (
          <div key={t} style={{ flex: 1, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 12px', fontSize: 12, color: 'var(--text-dim)', textAlign: 'center' }}>
            ✓ {t}
          </div>
        ))}
      </div>
    </div>
  );
}

function Field({ label, name, value, onChange, placeholder, icon }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--text-dim)', marginBottom: 8 }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>{icon}</span>
        <input
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={{
            width: '100%', padding: '12px 14px 12px 42px',
            background: 'var(--bg-card2)', border: '1px solid var(--border)',
            borderRadius: 10, color: 'var(--text)', fontSize: 14,
            fontFamily: "'DM Sans', sans-serif", outline: 'none',
            transition: 'border-color 0.2s',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--accent)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />
      </div>
    </div>
  );
}

function ConfirmationCard({ booking, onViewAll, onNew }) {
  return (
    <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center' }}>
      {/* Success icon */}
      <div style={{
        width: 72, height: 72, borderRadius: '50%',
        background: 'var(--green-dim)', border: '2px solid var(--green)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 32, margin: '0 auto 24px',
      }}>✓</div>

      <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.3px' }}>
        Ride Confirmed!
      </h2>
      <p style={{ color: 'var(--text-dim)', marginBottom: 32, fontSize: 15 }}>
        Booking #{booking.bookingId} · {booking.status}
      </p>

      {/* Driver card */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 20, padding: 28, marginBottom: 24, textAlign: 'left',
      }}>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 600 }}>
          Assigned Driver
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid var(--border)' }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--bg-card2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>🚗</div>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 18 }}>{booking.assignedDriver?.name}</div>
            <div style={{ color: 'var(--text-dim)', fontSize: 13, marginTop: 2 }}>{booking.assignedDriver?.vehicleType} · {booking.assignedDriver?.vehicleNumber}</div>
          </div>
          <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
            <div style={{ color: 'var(--yellow)', fontWeight: 600 }}>⭐ {booking.assignedDriver?.rating}</div>
            <div style={{ color: 'var(--text-dim)', fontSize: 12, marginTop: 2 }}>{booking.assignedDriver?.phone}</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <InfoRow icon="👤" label="Rider" value={booking.riderName} />
          <InfoRow icon="📍" label="From" value={booking.pickupLocation} />
          <InfoRow icon="🏁" label="To" value={booking.dropoffLocation} />
          <InfoRow icon="💰" label="Est. Fare" value={`LKR ${booking.estimatedFare?.toFixed(2)}`} highlight />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12 }}>
        <button onClick={onNew} style={{
          flex: 1, padding: '12px', borderRadius: 12, border: '1px solid var(--border)',
          background: 'transparent', color: 'var(--text)', fontSize: 14, fontWeight: 500,
          cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
        }}>
          Book Another
        </button>
        <button onClick={onViewAll} style={{
          flex: 1, padding: '12px', borderRadius: 12, border: 'none',
          background: 'linear-gradient(135deg, var(--accent), #a855f7)',
          color: '#fff', fontSize: 14, fontWeight: 600,
          cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
        }}>
          View All Bookings →
        </button>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value, highlight }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 14 }}>
      <span style={{ color: 'var(--text-dim)', display: 'flex', gap: 8 }}><span>{icon}</span>{label}</span>
      <span style={{ fontWeight: 600, color: highlight ? 'var(--accent-light)' : 'var(--text)' }}>{value}</span>
    </div>
  );
}
