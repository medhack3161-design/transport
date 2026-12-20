
import React, { useState } from "react";

function TripTotal() {
  const [trip, setTrip] = useState({
    departure: "Freetown",
    destination: "Makeni",
    category: "Adult",
    quantity: "1"
  });

  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  // Sample route fares in Leones
  const routes = [
    { departure: "Freetown", destination: "Makeni", fare: 100 },
    { departure: "Freetown", destination: "Bo", fare: 150 },
    { departure: "Freetown", destination: "Kenema", fare: 200 },
    { departure: "Freetown", destination: "Waterloo", fare: 30 }
  ];

  // Sample passenger discount rules
  const fareRules = {
    Adult: 0,
    Child: 50,
    Student: 20,
    "Senior Citizen": 30
  };

  // Sample additional surcharge
  const surchargePercentage = 0;

  const handleChange = (e) => {
    setTrip({
      ...trip,
      [e.target.name]: e.target.value
    });

    setResult(null);
    setMessage("");
  };

  const calculateFare = (e) => {
    e.preventDefault();

    const quantity = Number(trip.quantity);

    if (!Number.isInteger(quantity) || quantity <= 0) {
      setMessage("Please enter a valid passenger quantity.");
      setResult(null);
      return;
    }

    const selectedRoute = routes.find(
      route =>
        route.departure === trip.departure &&
        route.destination === trip.destination
    );

    if (!selectedRoute) {
      setMessage("Selected route is not available.");
      setResult(null);
      return;
    }

    const baseFare = selectedRoute.fare;
    const discountPercentage = fareRules[trip.category];

    const discountPerPassenger =
      baseFare * (discountPercentage / 100);

    const discountedFare = baseFare - discountPerPassenger;

    const surchargePerPassenger =
      discountedFare * (surchargePercentage / 100);

    const finalFarePerPassenger =
      discountedFare + surchargePerPassenger;

    const totalBaseFare = baseFare * quantity;
    const totalDiscount = discountPerPassenger * quantity;
    const totalSurcharge = surchargePerPassenger * quantity;
    const grandTotal = finalFarePerPassenger * quantity;

    setResult({
      baseFare,
      discountPercentage,
      totalBaseFare,
      totalDiscount,
      totalSurcharge,
      quantity,
      finalFarePerPassenger,
      grandTotal
    });

    setMessage("Fare calculated successfully!");
  };

  const formatMoney = (amount) => {
    return `Le ${amount.toFixed(2)}`;
  };

  return (
    <div className="trip-total-page">

      <div className="page-heading">
        <div>
          <h1>Trip Total Calculation</h1>
          <p>Calculate transport fares for multiple passengers.</p>
        </div>
      </div>

      {message && (
        <div className="trip-message">
          {message}
        </div>
      )}

      <div className="trip-calculator-card">

        <h2>Calculate Passenger Fare</h2>
        <p>Enter trip details to calculate the total fare.</p>

        <form onSubmit={calculateFare}>

          <div className="trip-form-grid">

            <div className="trip-field">
              <label>Departure Location</label>
              <select
                name="departure"
                value={trip.departure}
                onChange={handleChange}
              >
                <option value="Freetown">Freetown</option>
              </select>
            </div>

            <div className="trip-field">
              <label>Destination</label>
              <select
                name="destination"
                value={trip.destination}
                onChange={handleChange}
              >
                {routes
                  .filter(route => route.departure === trip.departure)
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

            <div className="trip-field">
              <label>Passenger Category</label>
              <select
                name="category"
                value={trip.category}
                onChange={handleChange}
              >
                <option value="Adult">Adult</option>
                <option value="Child">Child</option>
                <option value="Student">Student</option>
                <option value="Senior Citizen">Senior Citizen</option>
              </select>
            </div>

            <div className="trip-field">
              <label>Number of Passengers</label>
              <input
                type="number"
                name="quantity"
                min="1"
                step="1"
                value={trip.quantity}
                onChange={handleChange}
              />
            </div>

          </div>

          <button type="submit" className="calculate-trip-btn">
            Calculate Trip Total
          </button>

        </form>
      </div>

      {result && (
        <div className="trip-result-card">

          <h2>Fare Calculation Summary</h2>

          <div className="trip-result-grid">

            <div className="trip-result-item">
              <span>Route</span>
              <strong>
                {trip.departure} - {trip.destination}
              </strong>
            </div>

            <div className="trip-result-item">
              <span>Passenger Category</span>
              <strong>{trip.category}</strong>
            </div>

            <div className="trip-result-item">
              <span>Number of Passengers</span>
              <strong>{result.quantity}</strong>
            </div>

            <div className="trip-result-item">
              <span>Base Fare Per Passenger</span>
              <strong>{formatMoney(result.baseFare)}</strong>
            </div>

            <div className="trip-result-item">
              <span>Discount</span>
              <strong>{result.discountPercentage}%</strong>
            </div>

            <div className="trip-result-item">
              <span>Total Base Fare</span>
              <strong>{formatMoney(result.totalBaseFare)}</strong>
            </div>

            <div className="trip-result-item">
              <span>Total Discount</span>
              <strong>{formatMoney(result.totalDiscount)}</strong>
            </div>

            <div className="trip-result-item">
              <span>Total Surcharge</span>
              <strong>{formatMoney(result.totalSurcharge)}</strong>
            </div>

          </div>

          <div className="trip-grand-total">
            <span>Grand Total</span>
            <strong>{formatMoney(result.grandTotal)}</strong>
          </div>

          <p className="trip-per-passenger">
            Fare per passenger: {formatMoney(result.finalFarePerPassenger)}
          </p>

        </div>
      )}

    </div>
  );
}

export default TripTotal;
