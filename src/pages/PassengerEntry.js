
import React, { useState, useEffect } from "react";
import { validatePassenger } from "../utils/validation";

function PassengerEntry() {

  // 1. Load saved passengers
  const [passengers, setPassengers] = useState(() => {
    const savedPassengers = localStorage.getItem("registeredPassengers");

    return savedPassengers
      ? JSON.parse(savedPassengers)
      : [];
  });

  // 2. Save passengers whenever the list changes
  useEffect(() => {
    localStorage.setItem(
      "registeredPassengers",
      JSON.stringify(passengers)
    );
  }, [passengers]);

  // 3. Keep your other existing states below this line


  const [form, setForm] = useState({
    name: "",
    departure: "",
    destination: "",
    category: "Adult",
    quantity: "1"
  });

  const [message, setMessage] = useState("");

  const availableRoutes = [
    { departure: "Freetown", destination: "Makeni" },
    { departure: "Freetown", destination: "Bo" },
    { departure: "Freetown", destination: "Kenema" },
    { departure: "Freetown", destination: "Waterloo" }
  ];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // MODULE 4: INPUT VALIDATION
    const error = validatePassenger(
      {
        name: form.name,
        departure: form.departure,
        destination: form.destination,
        quantity: form.quantity
      },
      availableRoutes.map((route) => ({
        from: route.departure,
        to: route.destination
      }))
    );

    if (error) {
      setMessage(error);
      return;
    }

    // REGISTER PASSENGER AFTER VALIDATION
    const quantity = Number(form.quantity);

    const newPassenger = {
      id: Date.now(),
      name: form.name.trim(),
      departure: form.departure,
      destination: form.destination,
      category: form.category,
      quantity
    };

    setPassengers([...passengers, newPassenger]);

    setForm({
      name: "",
      departure: "",
      destination: "",
      category: "Adult",
      quantity: "1"
    });

    setMessage("Passenger registered successfully!");
  };

  const handleDelete = (id) => {
    setPassengers(
      passengers.filter((passenger) => passenger.id !== id)
    );

    setMessage("Passenger record deleted.");
  };

  return (
    <div className="passenger-page">

      <div className="passenger-header">
        <div>
          <h1>Passenger Entry</h1>
          <p>Register passengers and capture their trip information.</p>
        </div>

        <div className="passenger-count">
          <span>Registered Records</span>
          <strong>{passengers.length}</strong>
        </div>
      </div>

      {message && (
        <div className="passenger-message">
          {message}
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      <div className="passenger-form-card">
        <h2>Register New Passenger</h2>
        <p>Enter the passenger's information below.</p>

        <form onSubmit={handleSubmit}>

          <div className="passenger-form-grid">

            <div className="passenger-field">
              <label>Passenger Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="passenger-field">
              <label>Departure Location</label>
              <select
                name="departure"
                value={form.departure}
                onChange={handleChange}
              >
                <option value="">Select departure</option>
                {[...new Set(availableRoutes.map(r => r.departure))]
                  .map(location => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
              </select>
            </div>

            <div className="passenger-field">
              <label>Destination</label>
              <select
                name="destination"
                value={form.destination}
                onChange={handleChange}
              >
                <option value="">Select destination</option>
                {availableRoutes
                  .filter(route => route.departure === form.departure)
                  .map(route => (
                    <option
                      key={route.destination}
                      value={route.destination}
                    >
                      {route.destination}
                    </option>
                  ))}
              </select>
            </div>

            <div className="passenger-field">
              <label>Passenger Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="Adult">Adult</option>
                <option value="Child">Child</option>
                <option value="Student">Student</option>
                <option value="Senior Citizen">Senior Citizen</option>
              </select>
            </div>

            <div className="passenger-field">
              <label>Number of Passengers</label>
              <input
                type="number"
                name="quantity"
                min="1"
                step="1"
                value={form.quantity}
                onChange={handleChange}
              />
            </div>

          </div>

          <button type="submit" className="passenger-submit">
            + Register Passenger
          </button>

        </form>
      </div>

      <div className="passenger-table-card">

        <div className="passenger-table-heading">
          <div>
            <h2>Registered Passengers</h2>
            <p>Passenger trip records.</p>
          </div>
        </div>

        <div className="passenger-table-wrapper">
          <table className="passenger-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Passenger Name</th>
                <th>Route</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {passengers.length > 0 ? (
                passengers.map((passenger, index) => (
                  <tr key={passenger.id}>
                    <td>{index + 1}</td>
                    <td><strong>{passenger.name}</strong></td>
                    <td>
                      {passenger.departure} - {passenger.destination}
                    </td>
                    <td>
                      <span className="passenger-category">
                        {passenger.category}
                      </span>
                    </td>
                    <td>{passenger.quantity}</td>
                    <td>
                      <button
                        className="passenger-delete"
                        onClick={() => handleDelete(passenger.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="passenger-empty">
                    No passenger records available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="passenger-table-footer">
          Total passenger records: {passengers.length}
        </div>

      </div>

    </div>
  );
}

export default PassengerEntry;
