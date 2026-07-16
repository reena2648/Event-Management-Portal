import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingStatus, setBookingStatus] = useState('');

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data } = await api.get(`/events/${id}`);
        setEvent(data);
      } catch (error) {
        console.error("Error fetching event details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handleBookTicket = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    try {
      setBookingStatus('Booking...');
      await api.post('/tickets', { eventId: id });
      setBookingStatus('Success! Ticket Booked.');
    } catch (error) {
      setBookingStatus(error.response?.data?.message || 'Failed to book ticket.');
    }
  };

  if (loading) return <div className="container" style={{padding: '4rem 0'}}>Loading event details...</div>;
  if (!event) return <div className="container" style={{padding: '4rem 0'}}>Event not found.</div>;

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <div style={{ height: '400px', backgroundImage: `url(${event.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
        <div style={{ padding: '3rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
            <div>
              <span style={{ background: 'var(--primary-color)', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.875rem', fontWeight: '600', marginBottom: '1rem', display: 'inline-block' }}>{event.category}</span>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{event.title}</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Organized by {event.organizer?.name}</p>
            </div>
            {user?.role !== 'organizer' && (
              <div style={{ textAlign: 'right' }}>
                <button onClick={handleBookTicket} className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                  RSVP / Book Ticket
                </button>
                {bookingStatus && <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: bookingStatus.includes('Success') ? 'var(--success)' : 'var(--danger)' }}>{bookingStatus}</p>}
              </div>
            )}
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem', marginTop: '3rem' }}>
            <div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>About this Event</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>{event.description}</p>
            </div>
            <div className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Event Info</h3>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Date & Time</strong>
                <p style={{ color: 'var(--text-muted)' }}>{new Date(event.date).toLocaleString()}</p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Location</strong>
                <p style={{ color: 'var(--text-muted)' }}>{event.location}</p>
              </div>
              <div>
                <strong>Capacity</strong>
                <p style={{ color: 'var(--text-muted)' }}>{event.capacity} people max</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
