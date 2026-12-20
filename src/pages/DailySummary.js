
import React, { useState, useEffect } from "react";

function DailySummary() {
  const [trips, setTrips] = useState(() => {
    const savedTrips = localStorage.getItem("completedTrips");
    return savedTrips ? JSON.parse(savedTrips) : [];
  });

  const [form, setForm] = useState({
    passengerName: "",
    route: "",
    category: "Adult",
    quantity: 1,
    totalFare: "",
  });

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("completedTrips", JSON.stringify(trips));
  }, [trips]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveTrip = (e) => {
    e.preventDefault();

    if (
      !form.passengerName.trim() ||
      !form.route ||
      Number(form.quantity) <= 0 ||
      !Number.isInteger(Number(form.quantity)) ||
      form.totalFare === "" ||
      !Number.isFinite(Number(form.totalFare)) ||
      Number(form.totalFare) < 0
    ) {
      setMessage("Please enter valid trip details.");
      return;
    }

    const newTrip = {
      id: Date.now(),
      passengerName: form.passengerName.trim(),
      route: form.route,
      category: form.category,
      quantity: Number(form.quantity),
      totalFare: Number(form.totalFare),
      date: new Date().toISOString().split("T")[0],
    };

    setTrips((previousTrips) => [...previousTrips, newTrip]);

    setForm({
      passengerName: "",
      route: "",
      category: "Adult",
      quantity: 1,
      totalFare: "",
    });

    setMessage("Trip saved successfully!");
  };

  const filteredTrips = trips.filter(
    (trip) => trip.date === selectedDate
  );

  const totalTrips = filteredTrips.length;

  const totalPassengers = filteredTrips.reduce(
    (total, trip) => total + trip.quantity,
    0
  );

  const totalRevenue = filteredTrips.reduce(
    (total, trip) => total + trip.totalFare,
    0
  );

  const downloadCSV = () => {
    if (filteredTrips.length === 0) {
      setMessage("There are no trips to export for this date.");
      return;
    }

    const headers = [
      "Passenger Name",
      "Route",
      "Category",
      "Quantity",
      "Total Fare",
      "Date",
    ];

    const rows = filteredTrips.map((trip) => [
      trip.passengerName,
      trip.route,
      trip.category,
      trip.quantity,
      trip.totalFare,
      trip.date,
    ]);

    const escapeCSV = (value) =>
      `"${String(value).replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `Daily-Summary-${selectedDate}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
    setMessage("CSV report downloaded successfully!");
  };

  const deleteTrip = (id) => {
    if (window.confirm("Are you sure you want to delete this trip?")) {
      setTrips((previousTrips) =>
        previousTrips.filter((trip) => trip.id !== id)
      );
    }
  };

  return (
    <div className="daily-summary">
      <div className="summary-heading">
        <div>
          <h2>Daily Trip Summary</h2>
          <p>Manage completed trips and daily transport revenue.</p>
        </div>

        <button className="csv-button" onClick={downloadCSV}>
          Download CSV
        </button>
      </div>

      <div className="summary-date">
        <label>Select Summary Date</label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Trips</h3>
          <h2>{totalTrips}</h2>
        </div>

        <div className="summary-card">
          <h3>Total Passengers</h3>
          <h2>{totalPassengers}</h2>
        </div>

        <div className="summary-card">
          <h3>Total Revenue</h3>
          <h2>Le {totalRevenue.toLocaleString()}</h2>
        </div>
      </div>

      <div className="trip-form-section">
        <h3>Record Completed Trip</h3>

        <form onSubmit={saveTrip} className="trip-form">
          <input
            type="text"
            name="passengerName"
            placeholder="Passenger Name"
            value={form.passengerName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="route"
            placeholder="Route e.g. Freetown - Makeni"
            value={form.route}
            onChange={handleChange}
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Adult</option>
            <option>Child</option>
            <option>Student</option>
            <option>Senior Citizen</option>
          </select>

          <input
            type="number"
            name="quantity"
            min="1"
            step="1"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handleChange}
          />

          <input
            type="number"
            name="totalFare"
            min="0"
            step="0.01"
            placeholder="Total Fare (Le)"
            value={form.totalFare}
            onChange={handleChange}
          />

          <button type="submit">Save Completed Trip</button>
        </form>

        {message && <p className="summary-message">{message}</p>}
      </div>

      <div className="trip-history">
        <h3>Completed Trips</h3>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Passenger</th>
                <th>Route</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Total Fare</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredTrips.length > 0 ? (
                filteredTrips.map((trip) => (
                  <tr key={trip.id}>
                    <td>{trip.passengerName}</td>
                    <td>{trip.route}</td>
                    <td>{trip.category}</td>
                    <td>{trip.quantity}</td>
                    <td>Le {trip.totalFare.toLocaleString()}</td>
                    <td>{trip.date}</td>
                    <td>
                      <button
                        className="delete-trip"
                        onClick={() => deleteTrip(trip.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">
                    No completed trips found for this date.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DailySummary;
