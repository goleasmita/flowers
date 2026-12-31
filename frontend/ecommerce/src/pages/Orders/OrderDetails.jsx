import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./orders.css";

export default function OrderDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const getToken = () => {
    const savedAuth = JSON.parse(localStorage.getItem("auth") || "null");

    return savedAuth?.token;
  };

  const getOrder = async () => {
    try {
      const token = getToken();

      if (!token) {
        navigate("/login");
        return;
      }

      const { data } = await axios.get(
        `${import.meta.env.VITE_API_ORDER}/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        setOrder(data.order);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrder();
  }, [id]);

  const cancelOrder = async () => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?",
    );

    if (!confirmCancel) return;

    try {
      const token = getToken();

      if (!token) {
        navigate("/login");
        return;
      }

      const { data } = await axios.put(
        `${import.meta.env.VITE_API_ORDER}/cancel/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        alert("Order cancelled successfully");
        setOrder(data.order);
      }
    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Unable to cancel order");
    }
  };

  if (loading) {
    return (
      <div className="orders-page">
        <h2>Loading order...</h2>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="orders-page">
        <h2>Order not found</h2>
      </div>
    );
  }

  const statuses = [
    "Pending",
    "Confirmed",
    "Processing",
    "Ready for Delivery",
    "Out for Delivery",
    "Delivered",
  ];

  const currentIndex = statuses.indexOf(order.status);

  return (
    <div className="orders-page">
      <div className="order-details">
        <button className="back-btn" onClick={() => navigate("/orders")}>
          ← Back to Orders
        </button>

        <h1>Order #{order._id.slice(-6).toUpperCase()}</h1>

        <p style={{ color: "#F7ECDA" }}>
          Placed on {new Date(order.createdAt).toLocaleDateString()}
        </p>

        {/* STATUS */}

        <div className="order-tracking">
          <h2>Order Status</h2>

          <div className="status-timeline">
            {statuses.map((status, index) => {
              const completed =
                order.status !== "Cancelled" && index <= currentIndex;

              return (
                <div
                  className={`status-step ${completed ? "completed" : ""}`}
                  key={status}>
                  <div className="status-circle">{completed ? "✓" : ""}</div>

                  <span>{status}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* CANCELLED */}

        {order.status === "Cancelled" && (
          <div className="cancelled-box">❌ This order has been cancelled.</div>
        )}

        {/* PRODUCTS */}

        <div className="order-detail-box">
          <h2>Products</h2>

          {order.products.map((item) => (
            <div className="detail-product" key={item.product}>
              <img
                src={
                  item.photo?.startsWith("http")
                    ? item.photo
                    : `/uploads/${item.photo}`
                }
                alt={item.name}
              />
              <div>
                <h4>{item.name}</h4>

                <p>
                  ₹{item.price} × {item.quantity}
                </p>
              </div>

              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}
        </div>

        {/* ADDRESS */}

        <div className="order-detail-box">
          <h2>Delivery Address</h2>

          <p>
            <strong>{order.shippingAddress.name}</strong>
          </p>

          <p>{order.shippingAddress.phone}</p>

          <p>{order.shippingAddress.address}</p>

          <p>
            {order.shippingAddress.city} - {order.shippingAddress.pincode}
          </p>
        </div>

        {/* PAYMENT */}

        <div className="order-detail-box">
          <h2>Payment</h2>

          <p>Method: {order.paymentMethod}</p>

          <p>
            Payment Status: <strong>{order.paymentStatus}</strong>
          </p>

          <h3>Total: ₹{order.totalAmount}</h3>
        </div>

        {/* CANCEL */}

        {(order.status === "Pending" || order.status === "Confirmed") && (
          <button className="cancel-order-btn" onClick={cancelOrder}>
            Cancel Order
          </button>
        )}
      </div>
    </div>
  );
}
