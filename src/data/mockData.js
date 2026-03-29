// Centralized data representing farm metrics and system actors
export const sensorData = [
  { id: 1, label: "Temperature", value: "28", unit: "°C", status: "Normal" },
  { id: 2, label: "Humidity", value: "65", unit: "%", status: "Optimal" },
  { id: 3, label: "Soil Moisture", value: "18", unit: "%", status: "Low" }
];

export const initialAlerts = [
  { id: 101, message: "Critical: Soil moisture below 20%", time: "5 mins ago" },
  { id: 102, message: "Warning: High temperature detected", time: "1 hour ago" }
];