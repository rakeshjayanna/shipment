import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => {
      navigate("/shipments", { replace: true });
    }, 1400);

    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="welcomeScreen" aria-live="polite">
      <div className="welcomeHero">
        <h1 className="welcomeTitle">Welcome to Shipment Tracker</h1>
        <p className="welcomeHint">Redirecting to Shipments…</p>
      </div>
    </div>
  );
}
