import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        if (user.role === 'organizer') {
          // Organizers see all events, we filter on frontend for simplicity, 
          // or ideally have a /events/my-events endpoint. Using all events filtered for now.
          const response = await api.get('/events');
          const myEvents = response.data.filter(ev => ev.organizer._id === user._id || ev.organizer === user._id);
          setData(myEvents);
        } else {
          // Attendees see their tickets
          const response = await api.get('/tickets/my-tickets');
          setData(response.data);
        }
      } catch (error) {
        console.error("Error fetching dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  if (!user) return <div className="container" style={{padding: '4rem 0'}}>Please log in.</div>;

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Welcome, {user.name}</h2>
        {user.role === 'organizer' && (
          <Link to="/create-event" className="btn btn-primary">Create New Event</Link>
        )}
      </div>

      <div className="dashboard-content glass-panel" style={{ padding: '2rem' }}>
        <h3>{user.role === 'organizer' ? 'My Managed Events' : 'My Booked Tickets'}</h3>
        
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div style={{ marginTop: '1.5rem' }}>
            {data.length > 0 ? (
              <ul style={{ listStyle: 'none' }}>
                {data.map((item) => (
                  <li key={item._id} style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ fontSize: '1.2rem' }}>
                        {user.role === 'organizer' ? item.title : item.event?.title}
                      </h4>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        {user.role === 'organizer' 
                          ? new Date(item.date).toLocaleDateString()
                          : `Status: ${item.status}`
                        }
                      </p>
                    </div>
                    {user.role === 'organizer' && (
                      <Link to={`/events/${item._id}`} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>View</Link>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No records found. {user.role === 'organizer' ? 'Create an event to get started.' : 'Browse events and book a ticket!'}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
