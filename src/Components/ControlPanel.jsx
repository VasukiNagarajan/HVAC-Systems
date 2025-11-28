import React from "react";

const ControlPanel = ({
  weekendMode,
  setWeekendMode,
  targetTemp,
  setTargetTemp,
}) => {
  return (
    <div className="control">
      <div>
        <label>
          <input
            type="checkbox"
            checked={weekendMode}
            onChange={() => setWeekendMode(!weekendMode)}
          />
          {"  "}Weekend Mode
        </label>
      </div>

      {!weekendMode && (
        <div>
          <label>Manual Temperature: </label>
          <input
            type="number"
            value={targetTemp}
            onChange={(e) => setTargetTemp(e.target.value)}
            min="16"
            max="30"
          />
        </div>
      )}
    </div>
  );
};

export default ControlPanel;
