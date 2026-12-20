
import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const goToLogin = () => {
    document.getElementById("login-card")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter your username and password.");
      return;
    }

    if (username === "admin" && password === "admin123") {
      onLogin();
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <div className="transit-landing">

      {/* HEADER */}
      <header className="transit-header">
        <div className="transit-brand">
          <div className="brand-logo">B</div>

          <div className="brand-name">
            <h2>TRANSIT</h2>
            <span>FARE CALCULATOR</span>
          </div>
        </div>

        <button className="header-login" onClick={goToLogin}>
          Login <span>→</span>
        </button>
      </header>

      {/* MAIN CONTENT */}
      <main className="transit-main">

        {/* LEFT SIDE */}
        <section className="hero-section">

          <div className="hero-content">
            <h1>
              Smart and Easy
              <br />
              Fare <span>Management.</span>
            </h1>

            <p>
              Manage routes, register passengers, calculate fares,
              generate receipts and monitor daily transportation
              activities from one platform. The development of this application is aimed at improving the
                efficiency of fare management and providing a seamless. thanks to Mohamed Sesay for developing this application.
            </p>

            <div className="hero-buttons">
              <button className="get-started" onClick={goToLogin}>
                Get Started <span>→</span>
              </button>

              <button
                className="watch-demo"
                onClick={() =>
                  setMessage(
                    "Welcome to TRANSIT! Use the login form to access the transport dashboard and explore its features."
                  )
                }
              >
                <span className="play-icon">▶</span>
                Watch Demo
              </button>
            </div>

            {message && (
              <div className="demo-message">
                {message}
                <button onClick={() => setMessage("")}>×</button>
              </div>
            )}
          </div>

          {/* FEATURES */}
          <div className="hero-features">
            <div className="hero-feature">
              <span className="feature-icon">🚌</span>
              <span>Route<br />Management</span>
            </div>

            <div className="feature-divider"></div>

            <div className="hero-feature">
              <span className="feature-icon">👥</span>
              <span>Passenger<br />Records</span>
            </div>

            <div className="feature-divider"></div>

            <div className="hero-feature">
              <span className="feature-icon">▦</span>
              <span>Fare<br />Calculation</span>
            </div>

            <div className="feature-divider"></div>

            <div className="hero-feature">
              <span className="feature-icon">▤</span>
              <span>Digital<br />Receipts</span>
            </div>
          </div>
        </section>

        {/* RIGHT SIDE LOGIN CARD */}
        <section className="login-card" id="login-card">

          <div className="login-card-logo">B</div>

          <h2>Welcome Back!</h2>
          <p className="login-subtitle">
            Sign in to access your transport dashboard.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="login-input">
              <span className="input-icon">♙</span>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="login-input">
              <span className="input-icon">♙</span>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Show or hide password"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={() =>
                  setMessage(
                    "Please contact your system administrator to reset your password."
                  )
                }
              >
                Forgot password?
              </button>
            </div>

            {error && <div className="login-error">{error}</div>}

            <button type="submit" className="dashboard-login">
              Login to Dashboard <span>→</span>
            </button>

          </form>

          <div className="login-card-footer">
            © 2026 Transport Fare Calculator
          </div>
        </section>

      </main>
    </div>
  );
}

export default Login;
