import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import AddShipment from "./components/AddShipment";
import ShipmentList from "./components/ShipmentList";
import Welcome from "./pages/Welcome";

function AppFrame() {
  const location = useLocation();
  const showNavbar = location.pathname !== "/";

  return (
    <div className="appPage">
      <div className="appShell">
        {showNavbar ? <Navbar /> : null}
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/shipments" element={<ShipmentList />} />
          <Route path="/add" element={<AddShipment />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppFrame />
    </BrowserRouter>
  );
}

export default App;