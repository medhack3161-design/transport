
import React, { useState, useRef } from "react";
import html2pdf from "html2pdf.js";

function Receipt() {
  const [receipt, setReceipt] = useState(null);
  const receiptRef = useRef(null);

  const [form, setForm] = useState({
    passengerName: "",
    departure: "Freetown",
    destination: "Makeni",
    category: "Adult",
    quantity: "1"
  });

  const routes = [
    { departure: "Freetown", destination: "Makeni", fare: 100 },
    { departure: "Freetown", destination: "Bo", fare: 150 },
    { departure: "Freetown", destination: "Kenema", fare: 200 },
    { departure: "Freetown", destination: "Waterloo", fare: 30 }
  ];

  const discounts = {
    Adult: 0,
    Child: 50,
    Student: 20,
    "Senior Citizen": 30
  };

  const surchargePercentage = 0;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const generateReceipt = (e) => {
    e.preventDefault();

    const quantity = Number(form.quantity);

    if (!form.passengerName.trim()) {
      alert("Please enter the passenger's name.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      alert("Please enter a valid passenger quantity.");
      return;
    }

    const selectedRoute = routes.find(
      route =>
        route.departure === form.departure &&
        route.destination === form.destination
    );

    if (!selectedRoute) {
      alert("Selected route is not available.");
      return;
    }

    const baseFare = selectedRoute.fare;
    const discountPercentage = discounts[form.category];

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

    setReceipt({
      receiptNumber: `RCPT-${Date.now()}`,
      date: new Date().toLocaleString(),
      passengerName: form.passengerName.trim(),
      departure: form.departure,
      destination: form.destination,
      category: form.category,
      quantity,
      baseFare,
      discountPercentage,
      totalBaseFare,
      totalDiscount,
      totalSurcharge,
      grandTotal
    });
  };

  const formatMoney = (amount) => {
    return `Le ${amount.toFixed(2)}`;
  };

  // PRINT RECEIPT
  const printReceipt = () => {
    window.print();
  };

  // DOWNLOAD RECEIPT AS PDF
  const downloadReceipt = () => {
    const element = receiptRef.current;

    if (!element) {
      alert("Please generate a receipt first.");
      return;
    }

    const options = {
      margin: 10,
      filename: `Receipt-${receipt.receiptNumber}.pdf`,
      image: {
        type: "jpeg",
        quality: 0.98
      },
      html2canvas: {
        scale: 2,
        useCORS: true
      },
      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait"
      }
    };

    html2pdf().set(options).from(element).save();
  };

  return (
    <div className="receipt-page">

      <div className="page-heading no-print">
        <div>
          <h1>Receipt Generation</h1>
          <p>Generate, download and print passenger fare receipts.</p>
        </div>
      </div>

      <div className="receipt-form-card no-print">
        <h2>Enter Receipt Information</h2>

        <form onSubmit={generateReceipt}>

          <div className="receipt-form-grid">

            <div className="receipt-field">
              <label>Passenger Name</label>
              <input
                type="text"
                name="passengerName"
                placeholder="Enter passenger name"
                value={form.passengerName}
                onChange={handleChange}
              />
            </div>

            <div className="receipt-field">
              <label>Departure</label>
              <select
                name="departure"
                value={form.departure}
                onChange={handleChange}
              >
                <option value="Freetown">Freetown</option>
              </select>
            </div>

            <div className="receipt-field">
              <label>Destination</label>
              <select
                name="destination"
                value={form.destination}
                onChange={handleChange}
              >
                {routes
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

            <div className="receipt-field">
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

            <div className="receipt-field">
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

          <button type="submit" className="generate-receipt-btn">
            Generate Receipt
          </button>

        </form>
      </div>

      {receipt && (
        <>
          <div className="receipt-paper" ref={receiptRef}>

            <div className="receipt-top">
              <h2>NURR TRANSPORT SERVICES</h2>
              <p>TRANSPORT FARE RECEIPT</p>
              <span>Thank you for travelling with us!</span>
            </div>

            <div className="receipt-details">

              <div>
                <span>Receipt Number</span>
                <strong>{receipt.receiptNumber}</strong>
              </div>

              <div>
                <span>Date & Time</span>
                <strong>{receipt.date}</strong>
              </div>

              <div>
                <span>Passenger Name</span>
                <strong>{receipt.passengerName}</strong>
              </div>

              <div>
                <span>Route</span>
                <strong>
                  {receipt.departure} - {receipt.destination}
                </strong>
              </div>

              <div>
                <span>Passenger Category</span>
                <strong>{receipt.category}</strong>
              </div>

              <div>
                <span>Passenger Quantity</span>
                <strong>{receipt.quantity}</strong>
              </div>

            </div>

            <h3 className="receipt-breakdown-title">
              Fare Breakdown
            </h3>

            <table className="receipt-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Amount</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Base Fare Per Passenger</td>
                  <td>{formatMoney(receipt.baseFare)}</td>
                </tr>

                <tr>
                  <td>Total Base Fare</td>
                  <td>{formatMoney(receipt.totalBaseFare)}</td>
                </tr>

                <tr>
                  <td>Discount ({receipt.discountPercentage}%)</td>
                  <td>- {formatMoney(receipt.totalDiscount)}</td>
                </tr>

                <tr>
                  <td>Additional Surcharge</td>
                  <td>{formatMoney(receipt.totalSurcharge)}</td>
                </tr>
              </tbody>
            </table>

            <div className="receipt-total">
              <span>GRAND TOTAL</span>
              <strong>{formatMoney(receipt.grandTotal)}</strong>
            </div>

            <div className="receipt-footer">
              <p>Payment receipt generated successfully.</p>
              <strong>
                Thank you for choosing Nurr Transport Services!
              </strong>
            </div>

          </div>

          <div className="receipt-actions no-print">

            <button onClick={printReceipt}>
              Print Receipt
            </button>

            <button onClick={downloadReceipt}>
              Download PDF
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default Receipt;
