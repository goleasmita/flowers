import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./adminOrders.css";

export default function Orders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const statuses = [
    "Pending",
    "Confirmed",
    "Processing",
    "Ready for Delivery",
    "Out for Delivery",
    "Delivered",
    "Cancelled",
  ];

  const getToken = () => {
    const savedAuth = JSON.parse(localStorage.getItem("auth") || "null");

    return savedAuth?.token;
  };

  const getOrders = async () => {
    try {
      const token = getToken();

      if (!token) {
        navigate("/login");
        return;
      }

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
      console.log(error);

      if (error.response?.status === 401) {
        alert("Unauthorized. Please login as admin.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    try {
      const token = getToken();

      const { data } = await axios.put(
        `${import.meta.env.VITE_API_ORDER}/admin/status/${orderId}`,
        {
          status: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        alert("Order status updated successfully");

        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId ? { ...order, status: newStatus } : order,
          ),
        );
      }
    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Unable to update order status");
    }
  };

  if (loading) {
    return (
      <div className="admin-orders-page">
        <h2>Loading orders...</h2>
      </div>
    );
  }

  return (
    <div className="admin-orders-page">
      <div className="admin-orders-container">
        <div className="admin-orders-header">
          <div>
            <h1>Manage Orders</h1>
            <p>View and manage customer orders</p>
          </div>

          <div className="order-count">{orders.length} Orders</div>
        </div>

        {orders.length === 0 ? (
          <div className="no-orders">
            <h2>No Orders Found</h2>
            <p>There are no customer orders yet.</p>
          </div>
        ) : (
          <div className="admin-orders-list">
            {orders.map((order) => (
              <div className="admin-order-card" key={order._id}>
                {/* HEADER */}

                <div className="admin-order-header">
                  <div>
                    <h3>Order #{order._id.slice(-6).toUpperCase()}</h3>

                    <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>

                  <span
                    className={`admin-status ${order.status
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}>
                    {order.status}
                  </span>
                </div>

                {/* CUSTOMER */}

                <div className="customer-section">
                  <h4>Customer</h4>

                  <p>
                    <strong>{order.user?.name || "N/A"}</strong>
                  </p>

                  <p>{order.user?.email || "N/A"}</p>

                  <p>{order.user?.phone || "N/A"}</p>
                </div>

                {/* PRODUCTS */}

                <div className="admin-products">
                  <h4>Products</h4>

                  {order.products.map((item) => (
                    <div
                      className="admin-product"
                      key={item._id || item.product}>
                      <img
                        src={
                          item.photo?.startsWith("http")
                            ? item.photo
                            : `/uploads/${item.photo}`
                        }
                        alt={item.name}
                      />

                      <div className="admin-product-info">
                        <strong>{item.name}</strong>

                        <span>
                          ₹{item.price} × {item.quantity}
                        </span>
                      </div>

                      <strong>₹{item.price * item.quantity}</strong>
                    </div>
                  ))}
                </div>

                {/* ADDRESS */}

                <div className="admin-address">
                  <h4>Delivery Address</h4>

                  <p>{order.shippingAddress.name}</p>

                  <p>{order.shippingAddress.phone}</p>

                  <p>{order.shippingAddress.address}</p>

                  <p>
                    {order.shippingAddress.city} -{" "}
                    {order.shippingAddress.pincode}
                  </p>
                </div>

                {/* PAYMENT */}

                <div className="admin-payment">
                  <div>
                    <span>Payment</span>
                    <strong>{order.paymentMethod}</strong>
                  </div>

                  <div>
                    <span>Payment Status</span>
                    <strong>{order.paymentStatus}</strong>
                  </div>

                  <div>
                    <span>Total</span>
                    <strong>₹{order.totalAmount}</strong>
                  </div>
                </div>

                {/* STATUS UPDATE */}

                <div className="status-update">
                  <label>Update Order Status</label>

                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order._id, e.target.value)}>
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
