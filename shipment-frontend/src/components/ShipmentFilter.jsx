import { useState } from "react";
export default function ShipmentFilter({ onFilter, onShowAll }) {
  const [status, setStatus] = useState("");
  return (
    <div className="panel">
      <div className="panelHeader">
        <div>
          <h3 className="panelTitle">Filter</h3>
          <p className="panelHint">Filter shipments by status.</p>
        </div>
      </div>
      <div className="panelBody">
        <div className="controls">
          <div className="field">
            <span className="label">Status</span>
            <input
              className="input"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            />
          </div>
          <button className="button" onClick={() => onFilter(status)}>Filter</button>
          <button className="buttonSecondary" onClick={onShowAll}>Show All</button>
        </div>
      </div>
    </div>
  );
}