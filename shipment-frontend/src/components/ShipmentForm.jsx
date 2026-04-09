export default function ShipmentForm({ form, onChange, onAdd, onUpdate }) {
  const fields = ["shipmentId", "origin", "destination", "weight", "status"];
  return (
    <div className="panel">
      <div className="panelHeader">
        <div>
          <h3 className="panelTitle">Add / Update</h3>
          <p className="panelHint">Use the same form for creating or updating a shipment.</p>
        </div>
      </div>

      <div className="panelBody">
        <div className="formGrid">
          {fields.map((f) => (
            <div key={f} className={`field ${f === "weight" ? "span2" : ""}`.trim()}>
              <span className="label">{f}</span>
              <input
                className="input"
                name={f}
                value={form[f]}
                onChange={onChange}
              />
            </div>
          ))}
        </div>

        <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
          <button className="button" onClick={onAdd}>Add</button>
          <button className="buttonSecondary" onClick={onUpdate}>Update</button>
        </div>
      </div>
    </div>
  );
}