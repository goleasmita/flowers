import React from "react";
import { useDispatch, useSelector } from "react-redux";

import "./Cart.css";
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../../app/cartSlice";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.cartQuantity,
    0,
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.cartQuantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>

          <h2>Your Cart is Empty</h2>

          <p>Looks like you haven't added any flowers to your cart yet.</p>

          <button
            className="continue-shopping-btn"
            onClick={() => navigate("/products")}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      {/* Heading */}
      <div className="cart-header">
        <h1>My Cart</h1>

        <p>
          {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
        </p>
      </div>

      <div className="cart-container">
        {/* Cart Items */}
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item._id}>
              {/* Product Image */}
              <div className="cart-image-container">
                <img
                  className="cart-image"
                  src={
                    item.photo?.startsWith("http")
                      ? item.photo
                      : `/uploads/${item.photo}`
                  }
                  alt={item.name}
                />
              </div>

              {/* Product Details */}
              <div className="cart-product-details">
                <h3>{item.name}</h3>

                <span className="cart-category">{item.category}</span>

                <p className="cart-price">₹{item.price}</p>
              </div>

              {/* Quantity */}
              <div className="cart-quantity">
                <button onClick={() => dispatch(decreaseQuantity(item._id))}>
                  −
                </button>

                <span>{item.cartQuantity}</span>

                <button
                  onClick={() => {
                    if (item.cartQuantity >= item.quantity) {
                      Swal.fire({
                        icon: "warning",
                        title: "Out of Stock!",
                        text: `Only ${item.quantity} items are available in stock.`,
                        confirmButtonText: "OK",
                        confirmButtonColor: "rgb(92, 60, 25)",
                      });
                      return;
                    }

                    dispatch(increaseQuantity(item._id));
                  }}>
                  +
                </button>
              </div>

              {/* Subtotal */}
              <div className="cart-subtotal">
                <span>₹{item.price * item.cartQuantity}</span>
              </div>

              {/* Remove */}
              <button
                className="remove-cart-btn"
                onClick={() => dispatch(removeFromCart(item._id))}
                title="Remove item">
                ×
              </button>
            </div>
          ))}

          {/* Clear Cart */}
          <div className="clear-cart-container">
            <button
              className="clear-cart-btn"
              onClick={() => dispatch(clearCart())}>
              Clear Cart
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-line">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="summary-line">
            <span>Subtotal</span>
            <span>₹{totalPrice}</span>
          </div>

          <div className="summary-line">
            <span>Delivery</span>
            <span>Free</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total</span>
            <strong>₹{totalPrice}</strong>
          </div>

          <button
            className="checkout-btn"
            onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </button>

          <button
            className="continue-shopping"
            onClick={() => navigate("/products")}>
            ← Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
