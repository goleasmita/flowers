import React, { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import logo from "../assets/logo.png";
import { logout } from "../app/authSlice";
import { fetchWishlist } from "../app/wishListSlice";

export default function Navbar() {
  const location = useLocation();

  const isProductsPage = ["/allproducts", "/products"].includes(
    location.pathname,
  );
  const { user, token } = useSelector((state) => state.auth);

  const wishlistCount = useSelector(
    (state) => state.wishlist.wishlistItems.length,
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Fetch wishlist after login and on page refresh
  useEffect(() => {
    if (token && user && user.role !== 1) {
      dispatch(fetchWishlist());
    }
  }, [token, user, dispatch]);

  const handleLogOut = () => {
    dispatch(logout());
    navigate("/login");
  };

  // Scroll effect
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg fixed-top ${
          scrolled ? "navbar-scroll" : ""
        } ${isProductsPage ? "products-navbar" : ""}`}>
        <div className="container-fluid">
          <NavLink className="navbar-brand" to="/">
            <img src={logo} alt="Logo" />
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation">
            <span className="custom-toggler">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/allproducts">
                  Products
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/cart">
                  Cart
                </NavLink>
              </li>

              {!user ? (
                <>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/register">
                      Register
                    </NavLink>
                  </li>

                  <li className="nav-item">
                    <NavLink className="nav-link" to="/login">
                      Login
                    </NavLink>
                  </li>
                </>
              ) : (
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false">
                    {user.name}
                  </a>

                  <ul className="dropdown-menu dropdown-menu-end">
                    <li>
                      <NavLink
                        className="dropdown-item"
                        to={
                          user.role === 1
                            ? "/dashboard/admin"
                            : "/dashboard/user"
                        }>
                        👤 Dashboard
                      </NavLink>
                    </li>

                    {user.role !== 1 && (
                      <li>
                        <NavLink className="dropdown-item" to="/wishlist">
                          ❤️ Wishlist ({wishlistCount})
                        </NavLink>
                      </li>
                    )}

                    <li>
                      <hr className="dropdown-divider" />
                    </li>

                    <li>
                      <button className="dropdown-item" onClick={handleLogOut}>
                        🚪 Logout
                      </button>
                    </li>
                  </ul>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
