import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ManageOrders() {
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

  const getOrders = async () => {
    try {
      const token = localStorage.getItem("auth");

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
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      const token = localStorage.getItem("auth");

      const { data } = await axios.put(
        `${import.meta.env.VITE_API_ORDER}/admin/status/${orderId}`,
        {
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId
              ? {
                  ...order,
                  status: data.order.status,
                }
              : order,
          ),
        );
      }
    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Unable to update status");
    }
  };

  if (loading) {
    return <h3>Loading orders...</h3>;
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">Manage Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Products</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>#{order._id.slice(-6).toUpperCase()}</td>

                  <td>
                    <strong>{order.user?.name}</strong>

                    <br />

                    <small>{order.user?.email}</small>
                  </td>

                  <td>
                    {order.products.map((item) => (
                      <div key={item.product}>
                        {item.name} × {item.quantity}
                      </div>
                    ))}
                  </td>

                  <td>₹{order.totalAmount}</td>

                  <td>{order.paymentStatus}</td>

                  <td>
                    <select
                      className="form-select"
                      value={order.status}
                      onChange={(e) => updateStatus(order._id, e.target.value)}>
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
