import React from "react";

const StatusDisplay = ({ occupancy, targetTemp, weekendMode }) => {
  return (
    <div className="status">
      <div className="card">
        <h3>Current Occupancy</h3>
        <p style={{ fontSize: "20px", color: "#2563eb" }}>{occupancy} People</p>
      </div>

      <div className="card">
        <h3>Target Temperature</h3>
        <p style={{ fontSize: "20px", color: "#dc2626" }}>
          {weekendMode ? "Control Off" : `${targetTemp}°C`}
        </p>
      </div>

      <div className="card">
        <h3>Weekend Mode</h3>
        <p style={{ fontSize: "20px" }}>{weekendMode ? "ON" : "OFF"}</p>
      </div>
    </div>
  );
};

export default StatusDisplay;
