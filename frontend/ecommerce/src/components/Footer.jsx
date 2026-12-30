import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer overflow-hidden">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-4">
            <h2 className="footer-logo">Maison Rouge</h2>

            <p className="footer-text">
              Discover premium fashion collections crafted with elegance,
              quality, and timeless style.
            </p>

            <div className="social-icons">
              <a href="#">
                <FaFacebookF />
              </a>
              <a href="#">
                <FaInstagram />
              </a>
              <a href="#">
                <FaTwitter />
              </a>
              <a href="#">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-6">
            <h5>Quick Links</h5>

            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/products">Products</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-6">
            <h5>Customer Care</h5>

            <ul>
              <li>
                <Link to="/">My Account</Link>
              </li>
              <li>
                <Link to="/">Orders</Link>
              </li>
              <li>
                <Link to="/">Wishlist</Link>
              </li>
              <li>
                <Link to="/">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-3">
            <h5>Contact</h5>

            <p>
              <FaMapMarkerAlt /> Navi Mumbai, Maharashtra
            </p>
            <p>
              <FaPhoneAlt /> +91 9876543210
            </p>
            <p>
              <FaEnvelope /> support@maisonrouge.com
            </p>
          </div>
        </div>

        <hr />

        <div className="footer-bottom">
          © 2026 Maison Rouge. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
