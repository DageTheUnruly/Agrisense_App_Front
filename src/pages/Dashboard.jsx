import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusCard from '../components/StatusCard.jsx';
import AlertItem from '../components/AlertItem.jsx';
import { initialSensors, initialAlerts } from '../data/mockData.jsx';

const Dashboard = () => {
  const navigate = useNavigate();
  
  // Task 1: Component-level state representing the Gateway Status flag
  const [isSystemActive, setIsSystemActive] = useState(true);
  const [sensors, setSensors] = useState(initialSensors);
  const [alerts, setAlerts] = useState(initialAlerts);

  const handleTogglePower = (id) => {
    setSensors(prev => prev.map(s => s.id === id ? { ...s, power: !s.power } : s));
  };

  const handleDismiss = (id) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>AgriSense Dashboard</h1>
        <button onClick={() => navigate('/')}>Logout</button>
      </header>

      <section className="system-banner">
        {/* Visible UI update based on system status state */}
        <p>System Gateway: <strong>{isSystemActive ? "ONLINE" : "OFFLINE"}</strong></p>
        <button onClick={() => setIsSystemActive(!isSystemActive)}>
          {isSystemActive ? "Deactivate" : "Activate"}
        </button>
      </section>

      <div className="metrics-grid">
        {sensors.map(s => (
          <StatusCard key={s.id} {...s} onToggle={() => handleTogglePower(s.id)} />
        ))}
      </div>

      <section className="alerts-section">
        <h3>System Notifications ({alerts.length})</h3>
        {alerts.map(a => (
          <AlertItem key={a.id} {...a} onDismiss={handleDismiss} />
        ))}
      </section>
    </div>
  );
};

export default Dashboard;