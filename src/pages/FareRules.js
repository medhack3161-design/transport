
import React, { useState } from "react";

function FareRules() {
  const [rules, setRules] = useState([
    { category: "Adult", discount: 0 },
    { category: "Child", discount: 50 },
    { category: "Student", discount: 20 },
    { category: "Senior Citizen", discount: 30 },
  ]);

  const [surcharge, setSurcharge] = useState(0);
  const [message, setMessage] = useState("");

  const handleDiscountChange = (category, value) => {
    const discount = Number(value);

    if (value === "" || (discount >= 0 && discount <= 100)) {
      setRules((previousRules) =>
        previousRules.map((rule) =>
          rule.category === category
            ? { ...rule, discount: value }
            : rule
        )
      );
    }
  };

  const saveRules = () => {
    const validDiscounts = rules.every(
      (rule) =>
        rule.discount !== "" &&
        Number(rule.discount) >= 0 &&
        Number(rule.discount) <= 100
    );

    if (!validDiscounts) {
      setMessage("Please enter valid discounts between 0% and 100%.");
      return;
    }

    if (
      surcharge === "" ||
      Number(surcharge) < 0 ||
      Number(surcharge) > 1000
    ) {
      setMessage("Please enter a surcharge between 0% and 1000%.");
      return;
    }

    setMessage("Fare rules saved successfully!");
  };

  return (
    <div className="fare-rules-page">
      <div className="page-heading">
        <div>
          <h2>Fare Rules Management</h2>
          <p>Configure passenger discounts and trip surcharges.</p>
        </div>
      </div>

      {message && <div className="fare-message">{message}</div>}

      <div className="fare-rules-card">
        <h3>Passenger Discount Rules</h3>
        <p className="fare-description">
          Set the discount percentage for each passenger category.
        </p>

        <div className="fare-rules-table">
          <table>
            <thead>
              <tr>
                <th>Passenger Category</th>
                <th>Discount (%)</th>
              </tr>
            </thead>

            <tbody>
              {rules.map((rule) => (
                <tr key={rule.category}>
                  <td>{rule.category}</td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={rule.discount}
                      onChange={(e) =>
                        handleDiscountChange(
                          rule.category,
                          e.target.value
                        )
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="surcharge-section">
          <h3>Additional Surcharge</h3>
          <p className="fare-description">
            Set an additional percentage charged on the discounted fare.
          </p>

          <div className="surcharge-input">
            <label htmlFor="surcharge">Surcharge Percentage (%)</label>
            <input
              id="surcharge"
              type="number"
              min="0"
              max="1000"
              value={surcharge}
              onChange={(e) => setSurcharge(e.target.value)}
            />
          </div>
        </div>

        <button className="save-fare-btn" onClick={saveRules}>
          Save Fare Rules
        </button>
      </div>

      <div className="fare-note">
        <strong>Note:</strong> These are sample discount values for the
        project. They can be changed according to the transport operator's
        approved fare policy.
      </div>
    </div>
  );
}

export default FareRules;
