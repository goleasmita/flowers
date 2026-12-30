import React, { useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";
import "./login.css";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../app/authSlice";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${import.meta.env.VITE_API}/login`, {
        email,
        password,
      });

      if (res.data.success) {
        dispatch(
          loginSuccess({
            user: res.data.user,
            token: res.data.token,
          }),
        );
        alert(res.data.message);
        navigate("/");
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Left Side */}
        <div className="auth-left">
          <h1>Welcome Back!</h1>

          <p>
            Sign in to continue shopping and explore our latest collections.
          </p>
        </div>

        {/* Right Side */}
        <div className="auth-right">
          <h2>Login</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="email"
                className="form-control auth-input"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <input
                type="password"
                className="form-control auth-input"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button className="auth-btn">Login</button>

            <p className="bottom-text">
              Don't have an account? <NavLink to="/register">Register</NavLink>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
