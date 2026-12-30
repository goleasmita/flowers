import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./userDashboard.css";

export default function UserDashboard() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const getToken = () => {
    const savedAuth = JSON.parse(localStorage.getItem("auth") || "null");

    return savedAuth?.token;
  };

  const getUser = () => {
    const savedAuth = JSON.parse(localStorage.getItem("auth") || "null");

    return savedAuth?.user;
  };

  const getOrders = async () => {
    try {
      const token = getToken();

      if (!token) {
        navigate("/login");
        return;
      }

      const { data } = await axios.get(
        `${import.meta.env.VITE_API_ORDER}/my-orders`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        setOrders(data.orders || []);
      }
    } catch (error) {
      console.log("Dashboard orders error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setUser(getUser());
    getOrders();
  }, []);

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending",
  ).length;

  const activeOrders = orders.filter((order) =>
    [
      "Confirmed",
      "Processing",
      "Ready for Delivery",
      "Out for Delivery",
    ].includes(order.status),
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered",
  ).length;

  const recentOrders = orders.slice(0, 3);

  if (loading) {
    return (
      <div className="user-dashboard-loading">
        <h3>Loading dashboard...</h3>
      </div>
    );
  }

  return (
    <div className="user-dashboard pt-5">
      {/* HEADER */}

      <div className="dashboard-container">
        <div className="dashboard-welcome">
          <div>
            <p className="welcome-small">Welcome back 🌸</p>

            <h1>Hello, {user?.name || "Flower Lover"}!</h1>

            <p>
              Manage your orders and discover beautiful flowers for every
              occasion.
            </p>
          </div>

          <div className="dashboard-flower">🌷</div>
        </div>

        {/* STATS */}

        <div className="dashboard-stats">
          <div className="dashboard-stat-card">
            <div className="stat-icon">📦</div>

            <div>
              <span>Total Orders</span>
              <strong>{totalOrders}</strong>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-icon">⏳</div>

            <div>
              <span>Pending</span>
              <strong>{pendingOrders}</strong>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-icon">🚚</div>

            <div>
              <span>Active Orders</span>
              <strong>{activeOrders}</strong>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-icon">✓</div>

            <div>
              <span>Delivered</span>
              <strong>{deliveredOrders}</strong>
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS */}

        <div className="dashboard-section">
          <h2>Quick Actions</h2>

          <div className="quick-actions">
            <Link to="/allproducts" className="quick-action">
              <span>🌸</span>
              <div>
                <strong>Shop Flowers</strong>
                <p>Explore our collection</p>
              </div>
            </Link>

            <Link to="/orders" className="quick-action">
              <span>📦</span>
              <div>
                <strong>My Orders</strong>
                <p>View all your orders</p>
              </div>
            </Link>

            <Link to="/cart" className="quick-action">
              <span>🛒</span>
              <div>
                <strong>My Cart</strong>
                <p>View items in your cart</p>
              </div>
            </Link>
          </div>
        </div>

        {/* RECENT ORDERS */}

        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Orders</h2>

            {orders.length > 0 && <Link to="/orders">View All →</Link>}
          </div>

          {recentOrders.length === 0 ? (
            <div className="dashboard-empty">
              <div>🌸</div>

              <h3>No orders yet</h3>

              <p>Your beautiful flowers are waiting for you.</p>

              <Link to="/allproducts" className="shop-btn">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="recent-orders">
              {recentOrders.map((order) => (
                <div className="recent-order-card" key={order._id}>
                  <div className="recent-order-info">
                    <div className="recent-order-id">
                      Order #{order._id.slice(-6).toUpperCase()}
                    </div>

                    <span>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="recent-order-status">
                    <span
                      className={`dashboard-status ${order.status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="recent-order-total">₹{order.totalAmount}</div>

                  <Link to={`/orders/${order._id}`} className="view-btn">
                    View
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* PROFILE */}

        <div className="dashboard-profile">
          <div>
            <h2>My Profile</h2>

            <p>
              <strong>Name:</strong> {user?.name || "N/A"}
            </p>

            <p>
              <strong>Email:</strong> {user?.email || "N/A"}
            </p>

            <p>
              <strong>Phone:</strong> {user?.phone || "N/A"}
            </p>
          </div>

          <div className="profile-icon">👤</div>
        </div>
      </div>
    </div>
  );
}
