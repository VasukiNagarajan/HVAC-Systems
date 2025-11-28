import React from "react";

const HistoryLog = ({ history }) => {
  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Recent Activity</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {history.length === 0 ? (
          <p>No data yet...</p>
        ) : (
          history.slice(-5).reverse().map((item, index) => (
            <li
              key={index}
              style={{
                background: "#f9fafb",
                padding: "8px 12px",
                borderRadius: "6px",
                marginBottom: "6px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
              }}
            >
              <strong>Occupancy:</strong> {item.occupancy} →{" "}
              <strong>Temp:</strong> {item.temp}°C
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default HistoryLog;
