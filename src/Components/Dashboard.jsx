import React, { useState, useEffect } from "react";
import StatusDisplay from "./StatusDisplay";
import ControlPanel from "./ControlPanel";
import HistoryLog from "./HistoryLog";

const Dashboard = () => {
  const [occupancy, setOccupancy] = useState(0);
  const [targetTemp, setTargetTemp] = useState(24);
  const [weekendMode, setWeekendMode] = useState(false);
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(0);
  const [history, setHistory] = useState([]);

  // Fetch simulated data
  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error("Failed to load data:", err));
  }, []);

  // Simulate data updates every 3 seconds from JSON
  useEffect(() => {
    if (data.length === 0) return;

    const interval = setInterval(() => {
      setOccupancy(data[index].occupancy);
      setIndex((prev) => (prev + 1) % data.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [data, index]);

  // Adjust temperature automatically based on occupancy
  useEffect(() => {
    if (!weekendMode) {
      let newTemp;
      if (occupancy > 60) newTemp = 20;
      else if (occupancy > 30) newTemp = 22;
      else if (occupancy > 10) newTemp = 24;
      else newTemp = 26;
      setTargetTemp(newTemp);

      // Update history
      setHistory((prev) => [...prev, { occupancy, temp: newTemp }]);
    }
  }, [occupancy, weekendMode]);

  return (
    <div className="container">
      <h2>Smart HVAC Control Dashboard</h2>
      <StatusDisplay
        occupancy={occupancy}
        targetTemp={targetTemp}
        weekendMode={weekendMode}
      />
      <ControlPanel
        weekendMode={weekendMode}
        setWeekendMode={setWeekendMode}
        targetTemp={targetTemp}
        setTargetTemp={setTargetTemp}
      />
      <HistoryLog history={history} />
    </div>
  );
};

export default Dashboard;
