import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
import "./orders.css";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const getOrders = async () => {
    try {
      const savedAuth = JSON.parse(localStorage.getItem("auth") || "null");
      const token = savedAuth?.token;

      const { data } = await axios.get(
        `${import.meta.env.VITE_API_ORDER}/my-orders`,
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
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  if (loading) {
    return (
      <div className="orders-page">
        <div className="orders-loading">Loading your orders...</div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-wrapper">
        <div className="orders-heading">
          <span className="orders-eyebrow">YOUR SHOPPING JOURNEY</span>
          <h1>My Orders</h1>
          <p>Every bouquet tells a beautiful story.</p>
        </div>

        <div className="orders-count">
          <span>Order History</span>
          <span className="orders-count-number">
            {orders.length} {orders.length === 1 ? "Order" : "Orders"}
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="no-orders">
            <div className="no-orders-icon">🌷</div>
            <h2>No Orders Yet</h2>
            <p>Your beautiful flower journey starts here.</p>
            <NavLink to="/products">Explore Collection</NavLink>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div className="order-card" key={order._id}>
                <div className="order-top">
                  <div className="order-reference">
                    <span>ORDER ID</span>
                    <h3>#{order._id.slice(-6).toUpperCase()}</h3>
                    <p>
                      Placed on{" "}
                      {new Date(order.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <span
                    className={`order-status ${order.status
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}>
                    {order.status}
                  </span>
                </div>

                <div className="order-products">
                  {order.products.map((item, index) => (
                    <div className="order-product" key={item.product || index}>
                      <div className="order-product-image">
                        <img
                          src={
                            item.photo?.startsWith("http")
                              ? item.photo
                              : `/uploads/${item.photo}`
                          }
                          alt={item.name}
                        />
                      </div>

                      <div className="order-product-info">
                        <h4>{item.name}</h4>
                        <p>Quantity: {item.quantity}</p>
                        <strong>₹{item.price}</strong>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-bottom">
                  <div>
                    <span className="order-total-label">Total Amount</span>
                    <h3>₹{order.totalAmount}</h3>
                  </div>

                  <NavLink
                    to={`/orders/${order._id}`}
                    className="view-order-btn">
                    View Details <span>→</span>
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="orders-footer">
          <p>Thank you for choosing our flowers. 🌸</p>
          <NavLink to="/products">Continue Shopping →</NavLink>
        </div>
      </div>
    </div>
  );
}
