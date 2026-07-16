import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './Home.css';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await api.get('/events');
        setEvents(data);
      } catch (error) {
        console.error("Error fetching events", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container hero-content">
          <h1 className="hero-title">Discover Amazing Events</h1>
          <p className="hero-subtitle">Connect, Learn, and Grow with the best events around the world.</p>
        </div>
      </section>

      <section className="container events-section">
        <h2>Upcoming Events</h2>
        {loading ? (
          <p>Loading events...</p>
        ) : (
          <div className="events-grid">
            {events.length > 0 ? (
              events.map((event) => (
                <div key={event._id} className="event-card glass-panel">
                  <div className="event-img" style={{ backgroundImage: `url(${event.imageUrl})` }}>
                    <div className="event-category">{event.category}</div>
                  </div>
                  <div className="event-details">
                    <h3>{event.title}</h3>
                    <p className="event-date">
                      {new Date(event.date).toLocaleDateString()}
                    </p>
                    <p className="event-location">{event.location}</p>
                    <Link to={`/events/${event._id}`} className="btn btn-primary btn-full">
                      View Details
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p>No events found.</p>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
