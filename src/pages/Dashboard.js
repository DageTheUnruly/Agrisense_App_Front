import React, { useState } from 'react';
import MetricCard from '../components/MetricCard';
import { sensorData, initialAlerts } from '../data/mockData';

const Dashboard = () => {
  const [alerts, setAlerts] = useState(initialAlerts);

  return (
    <main className="dashboard-content">
      <section className="status-overview">
        <h2>Farm Status: Sector A</h2>
      </section>

      <section className="metrics-grid">
        {/* Rendering individual cards using the template expression and .map() */}
        {sensorData.map(sensor => (
          <MetricCard key={sensor.id} {...sensor} />
        ))}
      </section>

      <section className="alerts-panel">
        <h3>Live Notifications</h3>
        <ul>
          {alerts.map(alert => (
            <li key={alert.id}><strong>{alert.time}</strong>: {alert.message}</li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default Dashboard;