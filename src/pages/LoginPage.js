import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setAuth } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import axios from "axios";


export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "https://worksheet-product.mashupstack.com/login",
        form,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      dispatch(setAuth({ email: form.email, token: res.data.token }));
      navigate("/products");
    } catch (err) {
      console.error("Login failed:", err.response?.data || err.message);
      alert("Invalid email or password");
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2>Login</h2>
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
      <button type="submit">Login</button>
    </form>
  );
}