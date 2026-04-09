import { useState } from "react";
import axios from "axios";

function AddShipment() {

  const API = "http://localhost:8080/shipments";

  const [form, setForm] = useState({
    shipmentId: "",
    origin: "",
    destination: "",
    weight: "",
    status: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addShipment = () => {
    axios.post(API, form)
      .then(() => alert("Added!"))
      .catch(() => alert("Error"));
  };

  return (
    <div className="panel">
      <div className="panelHeader">
        <div>
          <h2 className="panelTitle">Add Shipment</h2>
          <p className="panelHint">Enter shipment details and submit.</p>
        </div>
      </div>

      <div className="panelBody">
        <div className="centerWrap">
          <div style={{ width: "min(760px, 100%)" }}>
            <div className="formGrid">
              <div className="field">
                <span className="label">Shipment ID</span>
                <input className="input" name="shipmentId" onChange={handleChange} />
              </div>
              <div className="field">
                <span className="label">Status</span>
                <input className="input" name="status" onChange={handleChange} />
              </div>
              <div className="field">
                <span className="label">Origin</span>
                <input className="input" name="origin" onChange={handleChange} />
              </div>
              <div className="field">
                <span className="label">Destination</span>
                <input className="input" name="destination" onChange={handleChange} />
              </div>
              <div className="field span2">
                <span className="label">Weight</span>
                <input className="input" name="weight" onChange={handleChange} />
              </div>
            </div>

            <div style={{ marginTop: 12, display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <button className="button" onClick={addShipment}>Add Shipment</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddShipment;