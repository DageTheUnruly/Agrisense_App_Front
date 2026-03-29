import React, { useState } from 'react';
import StatusCard from './components/StatusCard.jsx';
import AlertItem from './components/AlertItem.jsx';
import './App.css';

function App() {
  // Move sensors to state so the UI can "react" to changes
  const [sensors, setSensors] = useState([
    { id: 't1', label: "Temperature", value: "29", unit: "°C", status: "Normal", icon: "🌡️", power: true },
    { id: 'h1', label: "Humidity", value: "62", unit: "%", status: "Normal", icon: "💧", power: true },
    { id: 's1', label: "Soil Moisture", value: "15", unit: "%", status: "Critical", icon: "🌱", power: false }
  ]);

  const [alerts, setAlerts] = useState([
    { id: 1, message: "Soil moisture low in Sector 3", time: "10:30 AM" }
  ]);

  // Logic to toggle power for a specific sensor by ID
  const handleTogglePower = (id) => {
    setSensors(prevSensors => prevSensors.map(sensor => 
      sensor.id === id ? { ...sensor, power: !sensor.power } : sensor
    ));
  };

  const handleDismiss = (id) => {
    setAlerts(prevAlerts => prevAlerts.filter(alert => alert.id !== id));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>AgriSense Dashboard</h1>
      </header>

      <main className="dashboard-layout">
        <section className="metrics-grid">
          {sensors.map(s => (
            <StatusCard 
              key={s.id} 
              {...s} 
              onToggle={() => handleTogglePower(s.id)} 
            />
          ))}
        </section>

        {/* Alerts section remains the same */}
        <section className="alerts-section">
          <h2>Notifications</h2>
          <ul className="alerts-list">
            {alerts.map(alert => (
              <AlertItem key={alert.id} {...alert} onDismiss={handleDismiss} />
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;