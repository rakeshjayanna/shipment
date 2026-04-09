import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <div className="nav">
      <div className="navTitleWrap">
        <h2 className="navTitle">Shipment Tracker</h2>
        <p className="navSubtitle">Create, track, and filter shipments</p>
      </div>

      <div className="navLinks">
        <NavLink
          to="/shipments"
          className={({ isActive }) =>
            `navLink ${isActive ? "navLinkActive" : ""}`
          }
          end
        >
          Shipments
        </NavLink>
        <NavLink
          to="/add"
          className={({ isActive }) =>
            `navLink ${isActive ? "navLinkActive" : ""}`
          }
        >
          Add
        </NavLink>
      </div>
    </div>
  );
}

export default Navbar;