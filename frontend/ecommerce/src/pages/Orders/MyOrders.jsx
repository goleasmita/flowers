import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
import "./orders.css";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const getOrders = async () => {
    try {
      const token = localStorage.getItem("auth");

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
        <h2>Loading your orders...</h2>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-heading">
        <h1>My Orders</h1>
        <p>Track and manage your flower orders</p>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders">
          <h2>No Orders Yet 🌸</h2>

          <p>You haven't placed any orders yet.</p>

          <NavLink to="/products">Start Shopping</NavLink>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order._id}>
              <div className="order-top">
                <div>
                  <h4>Order #{order._id.slice(-6).toUpperCase()}</h4>

                  <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>

                <span
                  className={`order-status ${order.status
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-products">
                {order.products.map((item) => (
                  <div className="order-product" key={item.product}>
                    <img
                      src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${item.photo}`}
                      alt={item.name}
                    />

                    <div>
                      <h5>{item.name}</h5>

                      <p>
                        ₹{item.price} × {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-bottom">
                <strong>Total: ₹{order.totalAmount}</strong>

                <NavLink to={`/orders/${order._id}`} className="view-order-btn">
                  View Details
                </NavLink>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
