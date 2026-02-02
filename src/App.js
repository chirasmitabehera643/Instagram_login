import React, { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logged in as: ${form.username}`);
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="logo">Instagram</h1>

        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Phone number, username or email"
            value={form.username}
            onChange={handleChange}
            className="input"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="input"
          />

          <button className="button">Log in</button>
        </form>

        <div className="divider">
          <hr />
          <span>OR</span>
          <hr />
        </div>

        <p className="facebook">Log in with Facebook</p>
        <p className="forgot">Forgot password?</p>
      </div>

      <div className="signup-box">
        Don't have an account? <span className="signup">Sign up</span>
      </div>
    </div>
  );
}

export default App;