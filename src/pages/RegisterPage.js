
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";


export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      
     await axios.post(
  "https://worksheet-product.mashupstack.com/register",
  {
    user_name:form.name,
    email: form.email,
    password: form.password
  },
  {
    headers: { "Content-Type": "application/json" },
  }
);

      alert("Registration successful! Please log in.");
    
      navigate("/login");
    } catch (err) {
      console.error("Registration failed:", err.response?.data || err.message);
      alert(JSON.stringify(err.response?.data));
    }
  };

  return (
    <form className="register-form" onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />
      <button type="submit">Register</button>

      <p>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </form>
  );
}