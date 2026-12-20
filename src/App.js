
import React, { useState } from "react";
import "./App.css";
import Login from "./pages/Login";
import DailySummary from "./pages/DailySummary";
import Receipt from "./pages/Receipt";
import TripTotal from "./pages/TripTotal";
import FareRules from "./pages/FareRules";
import PassengerEntry from "./pages/PassengerEntry";
import RouteSetup from "./pages/RouteSetup";

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "routes", label: "Route Setup", icon: "↗" },
  { id: "passengers", label: "Passenger Entry", icon: "♙" },
  { id: "fare-rules", label: "Fare Rules", icon: "％" },
  { id: "trip-total", label: "Trip Total", icon: "▤" },
  { id: "receipt", label: "Receipt Generation", icon: "▧" },
  { id: "summary", label: "Daily Summary", icon: "▥" },
];

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const activeItem = menuItems.find(
    (item) => item.id === activePage
  );

  if (!isLoggedIn) {
  return <Login onLogin={() => setIsLoggedIn(true)} />;
}

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">B</div>
          <div>
            <h2>TRANSIT</h2>
            <span>FARE CALCULATOR</span>
          </div>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={
                activePage === item.id
                  ? "menu-item active"
                  : "menu-item"
              }
              onClick={() => setActivePage(item.id)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
  <div className="footer-avatar">GN</div>

  <div>
    <span>Transport System</span>
  </div>

  <button
    onClick={() => {
      setIsLoggedIn(false);
      setActivePage("dashboard");
    }}
    className="logout-button"
  >
    Logout
  </button>
  </div>
  </aside>


      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h3>{activeItem?.label}</h3>
            <p>Transport Fare Management System</p>
          </div>

          <div className="topbar-right">
            <span className="status-dot"></span>
            <span>System Online</span>
          </div>
        </header>

        <section className="page-content">

          {activePage === "dashboard" && <Dashboard setActivePage={setActivePage} />}

          {activePage === "routes" && <RouteSetup />}

          {activePage === "passengers" && <PassengerEntry />}

          {activePage === "fare-rules" && <FareRules />}

          {activePage === "trip-total" && <TripTotal />}

          {activePage === "receipt" && <Receipt />}

          {activePage === "summary" && <DailySummary />}

        </section>

      </main>
    </div>
  );
}

function Dashboard({ setActivePage }) {
  const descriptions = [
    "Manage transportation routes and base fares.",
    "Capture trip routes and passenger categories.",
    "Apply documented discounts and surcharges.",
    "Calculate the total cost for multiple passengers.",
    "Display an itemized transportation receipt.",
    "Save and summarize completed trips in CSV."
  ];

  return (
    <div className="dashboard">

      <div className="welcome-section">
        <div>
          <h1>Welcome to Transport Fare Calculator</h1>
          <p>
            Manage routes, passengers and transportation
            fares from one place.
          </p>
        </div>

        <div className="welcome-icon">🚌</div>
      </div>

      <h2 className="section-title">System Modules</h2>

      <div className="module-grid">

        {menuItems.slice(1).map((item, index) => (
          <div
            className="module-card"
            key={item.id}
            onClick={() => setActivePage(item.id)}
            style={{ cursor: "pointer" }}
          >
            <div className="card-icon">
              {item.icon}
            </div>

            <h3>{item.label}</h3>

            <p>{descriptions[index]}</p>
          </div>
        ))}

      </div>

      <div className="information-panel">
        <h3>About this application</h3>
        <p>
          The Transport Fare Calculator is developed
          by  Mohamed Sesay. It is designed to streamline the
          process of calculating transportation fares and managing passenger information.
        </p>
      </div>

    </div>
  );
}

export default App;
