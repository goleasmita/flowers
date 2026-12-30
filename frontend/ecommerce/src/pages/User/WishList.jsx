import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

import "./wishlist.css";
import { addToCart } from "../../app/cartSlice";
import { clearWishlist, removeFromWishlist } from "../../app/wishListSlice";

export default function WishList() {
  const dispatch = useDispatch();

  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));

    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: `${product.name} added to cart`,
      showConfirmButton: false,
      timer: 1500,
    });
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page pt-5">
        <div className="wishlist-empty">
          <div className="wishlist-empty-icon">♡</div>

          <h2>Your Wishlist is Empty</h2>

          <p>Save your favorite flowers here and find them easily later.</p>

          <Link to="/allproducts" className="wishlist-shop-btn">
            Explore Flowers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page pt-5 ">
      <div className="wishlist-container pt-2">
        <div className="wishlist-header">
          <div>
            <h1>My Wishlist ❤️</h1>

            <p>
              {wishlistItems.length}{" "}
              {wishlistItems.length === 1 ? "item" : "items"} saved
            </p>
          </div>

          <button
            className="clear-wishlist-btn"
            onClick={() => {
              Swal.fire({
                title: "Clear Wishlist?",
                text: "All saved products will be removed.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes, clear it",
                confirmButtonColor: "rgb(92, 60, 25)",
              }).then((result) => {
                if (result.isConfirmed) {
                  dispatch(clearWishlist());
                }
              });
            }}>
            Clear Wishlist
          </button>
        </div>

        <div className="wishlist-grid">
          {wishlistItems.map((product) => (
            <div className="wishlist-card" key={product._id}>
              <div className="wishlist-image-wrapper">
                <Link to={`/product/${product._id}`}>
                  <img
                    src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${product.photo}`}
                    alt={product.name}
                  />
                </Link>

                <button
                  className="wishlist-remove"
                  onClick={() => dispatch(removeFromWishlist(product._id))}>
                  ♥
                </button>
              </div>

              <div className="wishlist-content">
                <span className="wishlist-category">{product.category}</span>

                <h3>{product.name}</h3>

                <p>
                  {product.description?.length > 70
                    ? product.description.substring(0, 70) + "..."
                    : product.description}
                </p>

                <div className="wishlist-bottom">
                  <strong>₹{product.price}</strong>

                  <button
                    className="wishlist-cart-btn"
                    onClick={() => handleAddToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
