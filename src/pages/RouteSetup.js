
import React, { useState } from "react";

function RouteSetup() {
  // Sample routes for demonstration
  const [routes, setRoutes] = useState([
    {
      id: 1,
      departure: "Freetown",
      destination: "Makeni",
      fare: 100
    },
    {
      id: 2,
      departure: "Freetown",
      destination: "Bo",
      fare: 150
    },
    {
      id: 3,
      departure: "Freetown",
      destination: "Kenema",
      fare: 200
    },
    {
      id: 4,
      departure: "Freetown",
      destination: "Waterloo",
      fare: 30
    }
  ]);

  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [fare, setFare] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  // Add or update route
  const handleSubmit = (e) => {
    e.preventDefault();

    const from = departure.trim();
    const to = destination.trim();
    const amount = Number(fare);

    if (!from || !to || !fare.trim()) {
      setMessage("Please complete all fields.");
      return;
    }

    if (from.toLowerCase() === to.toLowerCase()) {
      setMessage("Departure and destination cannot be the same.");
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setMessage("Please enter a valid fare greater than zero.");
      return;
    }

    const duplicate = routes.some((route) => {
      const sameRoute =
        route.departure.toLowerCase() === from.toLowerCase() &&
        route.destination.toLowerCase() === to.toLowerCase();

      return sameRoute && route.id !== editingId;
    });

    if (duplicate) {
      setMessage("This route already exists.");
      return;
    }

    if (editingId !== null) {
      setRoutes((previousRoutes) =>
        previousRoutes.map((route) =>
          route.id === editingId
            ? {
                ...route,
                departure: from,
                destination: to,
                fare: amount
              }
            : route
        )
      );

      setMessage("Route updated successfully!");
    } else {
      const newRoute = {
        id: Date.now(),
        departure: from,
        destination: to,
        fare: amount
      };

      setRoutes((previousRoutes) => [
        ...previousRoutes,
        newRoute
      ]);

      setMessage("New route added successfully!");
    }

    resetForm();
  };

  // Clear form
  const resetForm = () => {
    setDeparture("");
    setDestination("");
    setFare("");
    setEditingId(null);
  };

  // Edit route
  const handleEdit = (route) => {
    setDeparture(route.departure);
    setDestination(route.destination);
    setFare(String(route.fare));
    setEditingId(route.id);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete route
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this route?"
    );

    if (confirmed) {
      setRoutes((previousRoutes) =>
        previousRoutes.filter((route) => route.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      setMessage("Route deleted successfully!");
    }
  };

  // Search routes
  const filteredRoutes = routes.filter((route) => {
    const routeName =
      `${route.departure} ${route.destination}`.toLowerCase();

    return routeName.includes(search.toLowerCase());
  });

  return (
    <div className="route-page">

      {/* PAGE HEADER */}
      <div className="route-page-header">
        <div>
          <h1>Route Management</h1>
          <p>
            Create, manage and maintain transportation
            routes and base fares.
          </p>
        </div>

        <div className="route-count">
          <span>Total Routes</span>
          <strong>{routes.length}</strong>
        </div>
      </div>

      {/* NOTIFICATION */}
      {message && (
        <div className="route-message">
          {message}
          <button onClick={() => setMessage("")}>
            ×
          </button>
        </div>
      )}

      {/* ROUTE FORM */}
      <div className="route-form-card">
        <div className="route-card-heading">
          <div>
            <h2>
              {editingId !== null
                ? "Update Route"
                : "Add New Route"}
            </h2>
            <p>Enter the route details and base fare.</p>
          </div>

          <span className="route-form-icon">↗</span>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="route-form-grid">

            <div className="route-field">
              <label>Departure Location</label>
              <input
                type="text"
                placeholder="e.g. Freetown"
                value={departure}
                onChange={(e) => setDeparture(e.target.value)}
              />
            </div>

            <div className="route-field">
              <label>Destination</label>
              <input
                type="text"
                placeholder="e.g. Makeni"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>

            <div className="route-field">
              <label>Base Fare (Le)</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Enter fare"
                value={fare}
                onChange={(e) => setFare(e.target.value)}
              />
            </div>

          </div>

          <div className="route-form-actions">
            <button type="submit" className="route-save-btn">
              {editingId !== null
                ? "Update Route"
                : "+ Add Route"}
            </button>

            <button
              type="button"
              className="route-cancel-btn"
              onClick={() => {
                resetForm();
                setMessage("");
              }}
            >
              Clear Form
            </button>
          </div>

        </form>
      </div>

      {/* ROUTE TABLE */}
      <div className="route-table-card">

        <div className="route-table-header">
          <div>
            <h2>Registered Routes</h2>
            <p>All available transportation routes.</p>
          </div>

          <input
            type="search"
            className="route-search"
            placeholder="Search routes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="route-table-wrapper">
          <table className="route-table">

            <thead>
              <tr>
                <th>#</th>
                <th>Departure</th>
                <th>Destination</th>
                <th>Base Fare</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredRoutes.length > 0 ? (
                filteredRoutes.map((route, index) => (
                  <tr key={route.id}>
                    <td>{index + 1}</td>

                    <td>
                      <strong>{route.departure}</strong>
                    </td>

                    <td>{route.destination}</td>

                    <td>
                      <span className="route-fare">
                        Le {route.fare.toFixed(2)}
                      </span>
                    </td>

                    <td>
                      <div className="route-actions">
                        <button
                          className="route-edit-btn"
                          onClick={() => handleEdit(route)}
                        >
                          Edit
                        </button>

                        <button
                          className="route-delete-btn"
                          onClick={() => handleDelete(route.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="route-empty">
                    No routes found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="route-table-footer">
          Showing {filteredRoutes.length} of {routes.length} routes
        </div>

      </div>

    </div>
  );
}

export default RouteSetup;
