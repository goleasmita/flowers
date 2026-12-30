import React, { useEffect, useState } from "react";
import axios from "axios";
import "./admin.css";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  // Get token
  const getToken = () => {
    const savedAuth = JSON.parse(localStorage.getItem("auth") || "null");
    return savedAuth?.token;
  };

  // Fetch products
  const getProducts = async () => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_API_PRODUCT}/`);

      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.log("Products Error:", error);
    }
  };

  // Fetch orders
  const getOrders = async () => {
    try {
      const token = getToken();

      const { data } = await axios.get(
        `${import.meta.env.VITE_API_ORDER}/admin/all`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        setOrders(data.orders);
      }
    } catch (error) {
      console.log("Orders Error:", error);
    }
  };

  // Fetch users
  const getUsers = async () => {
    try {
      const token = getToken();

      const { data } = await axios.get(`${import.meta.env.VITE_API}/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setUsers(data.users);
      }
    } catch (error) {
      console.log("Users Error:", error);
    }
  };

  // Load dashboard data
  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);

      await Promise.all([getProducts(), getOrders(), getUsers()]);

      setLoading(false);
    };

    loadDashboard();
  }, []);

  // Total revenue
  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + Number(order.totalAmount || 0), 0);

  // Recent orders
  const recentOrders = orders.slice(0, 5);

  // Status class
  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-success";

      case "Pending":
        return "bg-warning text-dark";

      case "Cancelled":
        return "bg-danger";

      case "Confirmed":
        return "bg-primary";

      case "Processing":
        return "bg-info text-dark";

      case "Ready for Delivery":
        return "bg-secondary";

      case "Out for Delivery":
        return "bg-dark";

      default:
        return "bg-secondary";
    }
  };

  return (
    <>
      {/* Header */}

      <div className="dashboard-header">
        <h2>Dashboard</h2>

        <p>Welcome back, Admin 👋</p>
      </div>

      {/* Statistics */}

      <div className="row g-4 mt-2">
        {/* Products */}

        <div className="col-lg-3 col-md-6">
          <div className="dashboard-card">
            <div>
              <small>Total Products</small>

              <h2>{loading ? "..." : products.length}</h2>
            </div>

            <div className="dashboard-icon">📦</div>
          </div>
        </div>

        {/* Orders */}

        <div className="col-lg-3 col-md-6">
          <div className="dashboard-card">
            <div>
              <small>Total Orders</small>

              <h2>{loading ? "..." : orders.length}</h2>
            </div>

            <div className="dashboard-icon">🛒</div>
          </div>
        </div>

        {/* Users */}

        <div className="col-lg-3 col-md-6">
          <div className="dashboard-card">
            <div>
              <small>Total Users</small>

              <h2>{loading ? "..." : users.length}</h2>
            </div>

            <div className="dashboard-icon">👥</div>
          </div>
        </div>

        {/* Revenue */}

        <div className="col-lg-3 col-md-6">
          <div className="dashboard-card">
            <div>
              <small>Total Revenue</small>

              <h2>
                {loading ? "..." : `₹${totalRevenue.toLocaleString("en-IN")}`}
              </h2>
            </div>

            <div className="dashboard-icon">💰</div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}

      <div className="dashboard-table mt-5">
        <div className="table-title">Recent Orders</div>

        {loading ? (
          <div className="text-center py-5">Loading orders...</div>
        ) : recentOrders.length === 0 ? (
          <div className="text-center py-5">No orders found.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-6).toUpperCase()}</td>

                    <td>{order.user?.name || "Unknown"}</td>

                    <td>
                      ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                    </td>

                    <td>{order.paymentMethod}</td>

                    <td>
                      <span className={`badge ${getStatusClass(order.status)}`}>
                        {order.status}
                      </span>
                    </td>

                    <td>
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
