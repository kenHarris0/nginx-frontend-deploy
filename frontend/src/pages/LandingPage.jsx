import React from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
    const navv=useNavigate()
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      
      {/* Navbar */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px",
        background: "#111",
        color: "#fff"
      }}>
        <h2>MyApp</h2>
        <div>
          <button style={btn} onClick={() => navv('/login')}>Login</button>
          <button style={{ ...btn, marginLeft: "10px" }} onClick={() => navv('/register')}>Signup</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        textAlign: "center",
        padding: "100px 20px",
        background: "#f5f5f5"
      }}>
        <h1 style={{ fontSize: "48px" }}>Welcome to MyApp 🚀</h1>
        <p style={{ marginTop: "10px", color: "#555" }}>
          Build and deploy your projects faster.
        </p>
        <button style={{ ...btn, marginTop: "20px" }} onClick={()=>navv('/nextpage')}>
          Get Started
        </button>
      </section>

      {/* Features */}
      <section style={{
        display: "flex",
        justifyContent: "space-around",
        padding: "50px"
      }}>
        <div style={card}>
          <h3>Fast</h3>
          <p>Super quick performance.</p>
        </div>

        <div style={card}>
          <h3>Secure</h3>
          <p>Your data is safe.</p>
        </div>

        <div style={card}>
          <h3>Easy</h3>
          <p>Simple to use UI.</p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        textAlign: "center",
        padding: "20px",
        background: "#111",
        color: "#fff"
      }}>
        © 2026 MyApp
      </footer>

    </div>
  );
}

const btn = {
  padding: "10px 20px",
  border: "none",
  borderRadius: "5px",
  background: "#007bff",
  color: "#fff",
  cursor: "pointer"
};

const card = {
  width: "200px",
  padding: "20px",
  background: "#fff",
  borderRadius: "10px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  textAlign: "center"
};