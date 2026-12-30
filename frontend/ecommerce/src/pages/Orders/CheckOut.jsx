import React, { useState } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../../app/cartSlice";

export default function CheckOut() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.cartQuantity,
    0,
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty");
      return;
    }

    try {
      const savedAuth = JSON.parse(localStorage.getItem("auth") || "null");

      const token =
        typeof savedAuth === "string" ? savedAuth : savedAuth?.token;

      if (!token) {
        alert("Please login before placing an order");
        navigate("/login");
        return;
      }

      const products = cartItems.map((item) => ({
        product: item._id,
        name: item.name,
        quantity: item.cartQuantity,
      }));

      const { data } = await axios.post(
        `${import.meta.env.VITE_API_ORDER}/create`,
        {
          products,
          shippingAddress: formData,
          paymentMethod: "COD",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      console.log("Order API response:", data);

      if (data.success && data.order?._id) {
        dispatch(clearCart());

        alert("Order placed successfully!");

        navigate(`/orders/${data.order._id}`);
      } else {
        alert("Order response is missing the order ID.");
      }
    } catch (error) {
      console.error("Order error:", error);

      alert(error.response?.data?.message || "Unable to place order");
    }
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4">Checkout</h2>

      <div className="row">
        <div className="col-md-7">
          <form onSubmit={placeOrder}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>

              <input
                type="text"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone</label>

              <input
                type="tel"
                name="phone"
                className="form-control"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Address</label>

              <textarea
                name="address"
                className="form-control"
                rows="3"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">City</label>

                <input
                  type="text"
                  name="city"
                  className="form-control"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Pincode</label>

                <input
                  type="text"
                  name="pincode"
                  className="form-control"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn"
              style={{
                background: "rgb(92, 60, 25)",
                color: "#fff",
              }}>
              Place Order
            </button>
          </form>
        </div>

        <div className="col-md-5">
          <div
            className="p-4 rounded"
            style={{
              background: "#efdfbbde",
              color: "rgb(92, 60, 25)",
            }}>
            <h4>Order Summary</h4>

            {cartItems.map((item) => (
              <div
                className="d-flex justify-content-between mb-2"
                key={item._id}>
                <span>
                  {item.name} × {item.cartQuantity}
                </span>

                <span>₹{item.price * item.cartQuantity}</span>
              </div>
            ))}

            <hr />

            <div className="d-flex justify-content-between">
              <strong>Total</strong>

              <strong>₹{totalAmount}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
