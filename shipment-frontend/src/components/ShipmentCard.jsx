export default function ShipmentCard({ shipment, onEdit }) {
  const { shipmentId, origin, destination, weight, status } = shipment;

  const statusBadgeClass = (value) => {
    const s = String(value ?? "").toLowerCase();
    if (/(delivered|completed|success)/.test(s)) return "badge badgeOk";
    if (/(pending|in transit|processing|shipped)/.test(s)) return "badge badgeWarn";
    if (/(cancel|failed|error|hold|delayed)/.test(s)) return "badge badgeBad";
    return "badge";
  };

  return (
    <div className="card">
      <div className="row">
        <h3 className="route">{origin} → {destination}</h3>
        <span className={statusBadgeClass(status)}>{status}</span>
      </div>
      <p className="meta">ID: {shipmentId}</p>
      <p className="meta">Weight: {weight}</p>
      <div className="cardActions">
        <button className="buttonSecondary" onClick={() => onEdit(shipment)}>Edit</button>
      </div>
    </div>
  );
}