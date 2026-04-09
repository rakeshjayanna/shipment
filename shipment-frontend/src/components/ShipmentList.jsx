import { useEffect, useState } from "react";
import axios from "axios";

function ShipmentList() {

  const API = "http://localhost:8080/shipments";

  const [shipments, setShipments] = useState([]);
  const [status, setStatus] = useState("");

  const load = () => {
    axios.get(API)
      .then(res => setShipments(res.data));
  };

  const filter = () => {
    axios.get(`${API}/status/${status}`)
      .then(res => setShipments(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const statusBadgeClass = (value) => {
    const s = String(value ?? "").toLowerCase();
    if (/(delivered|completed|success)/.test(s)) return "badge badgeOk";
    if (/(pending|in transit|processing|shipped)/.test(s)) return "badge badgeWarn";
    if (/(cancel|failed|error|hold|delayed)/.test(s)) return "badge badgeBad";
    return "badge";
  };

  return (
    <div className="panel">
      <div className="panelHeader">
        <div>
          <h2 className="panelTitle">All Shipments</h2>
          <p className="panelHint">Filter by status, or view everything.</p>
        </div>

        <div className="controls">
          <div className="field">
            <span className="label">Status filter</span>
            <input
              className="input"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            />
          </div>
          <button className="button" onClick={filter}>Filter</button>
          <button className="buttonSecondary" onClick={load}>Show All</button>
        </div>
      </div>

      <div className="panelBody">
        <div className="grid">
          {shipments.map(s => (
            <div key={s.shipmentId} className="card">
              <div className="row">
                <h3 className="route">{s.origin} → {s.destination}</h3>
                <span className={statusBadgeClass(s.status)}>{s.status}</span>
              </div>
              <p className="meta">ID: {s.shipmentId}</p>
              <p className="meta">Weight: {s.weight}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ShipmentList;