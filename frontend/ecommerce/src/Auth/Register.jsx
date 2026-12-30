import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./register.css";
import Swal from "sweetalert2";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${import.meta.env.VITE_API}/register`, {
        name,
        email,
        password,
        address,
        phone,
      });

      if (res.data.success) {
        await Swal.fire({
          icon: "success",
          title: "🎉 Welcome!",
          html: `
    <h4 style="color:rgb(92,60,25);margin-bottom:8px;">
      Your account has been created successfully.
    </h4>
    <p style="color:rgb(92,60,25);">
      Start shopping and enjoy exclusive offers!
    </p>
  `,
          background: "#efdfbb",
          color: "rgb(92,60,25)",
          confirmButtonText: "Continue",
          confirmButtonColor: "rgb(92,60,25)",
          timer: 2500,
          timerProgressBar: true,
          showConfirmButton: true,
          backdrop: `
    rgba(92,60,25,0.4)
  `,
        });

        navigate("/login");
      } else {
        Swal.fire({
          icon: "warning",
          title: "Oops!",
          text: res.data.message,
          background: "#efdfbb",
          color: "rgb(92, 60, 25)",
          confirmButtonColor: "rgb(92, 60, 25)",
        });
      }
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: error.response?.data?.message || "Something went wrong",
        background: "#efdfbb",
        color: "rgb(92, 60, 25)",
        confirmButtonColor: "rgb(92, 60, 25)",
      });
    }
  };

  return (
    <>
      <div className="register-page">
        <div className="register-card">
          <div className="left-side">
            <h1>Welcome!</h1>
            <p>
              Join our shopping community and discover amazing products with
              exclusive offers.
            </p>
          </div>

          <div className="right-side">
            <h2>Create Account</h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  placeholder="Plz enter your name"
                  type="text"
                  className="form-control login-input"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <input
                  placeholder="Plz enter your email"
                  type="email"
                  className="form-control  login-input"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <input
                  placeholder="plz enter your password"
                  type="password"
                  className="form-control  login-input"
                  id="exampleInputPassword1"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <input
                  placeholder="Plz enter your number"
                  type="text"
                  className="form-control  login-input"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <input
                  placeholder="Plz enter your address"
                  type="text"
                  className="form-control  login-input"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>

              <button className="btn-register">Create Account</button>

              <div className="login-link">
                Already have an account? <a href="/login">Login</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
