import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();
  function submit(e) {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }
    // dummy validation
    setError("");
    // simulate successful login
    nav("/dashboard");
  }
  return (
    <div className="page-center">
      <div className="card login-card">
        <h2>Customer Portal Login</h2>
        <form onSubmit={submit} className="form">
          <label>Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
          />
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
          />
          {error && <div className="error">{error}</div>}
          <button className="btn" type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
