import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

import "./wishlist.css";
import { addToCart } from "../../app/cartSlice";
import { removeWishlistItem } from "../../app/wishListSlice";

export default function WishList() {
  const dispatch = useDispatch();

  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);

  const loading = useSelector((state) => state.wishlist.loading);

  const handleAddToCart = (product) => {
    if (Number(product.quantity) <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Out of Stock!",
        text: "This flower is currently unavailable.",
      });
      return;
    }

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

  const handleRemove = async (id) => {
    const result = await dispatch(removeWishlistItem(id));

    if (removeWishlistItem.fulfilled.match(result)) {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Removed from wishlist",
        showConfirmButton: false,
        timer: 1500,
      });
    } else {
      Swal.fire("Error", result.payload || "Unable to remove item", "error");
    }
  };

  return (
    <div className="wishlist-page">
      <div className="wishlist-hero">
        <div className="wishlist-hero-content">
          <span className="wishlist-eyebrow">YOUR PERSONAL COLLECTION</span>

          <h1>Flowers You Love</h1>

          <p>
            Keep your favorite blooms close and make every special moment
            beautiful.
          </p>

          <div className="wishlist-count">
            <span>♥</span>
            {wishlistItems.length}{" "}
            {wishlistItems.length === 1 ? "Favorite" : "Favorites"}
          </div>
        </div>
      </div>

      <div className="wishlist-container">
        {loading ? (
          <div className="wishlist-empty">
            <h2>Loading your wishlist...</h2>
          </div>
        ) : wishlistItems.length === 0 ? (
          <div className="wishlist-empty">
            <div className="empty-heart">♡</div>

            <h2>Your wishlist is waiting</h2>

            <p>
              You haven't saved any flowers yet. Explore our collection and save
              the ones you love.
            </p>

            <Link to="/allproducts" className="wishlist-shop-btn">
              Explore Collection <span>→</span>
            </Link>
          </div>
        ) : (
          <>
            <div className="wishlist-section-header">
              <div>
                <span className="wishlist-subtitle">SAVED WITH LOVE</span>
                <h2>Your Favorite Collection</h2>
              </div>
            </div>

            <div className="wishlist-grid">
              {wishlistItems.map((product) => (
                <div className="wishlist-card" key={product._id}>
                  <div className="wishlist-image-wrapper">
                    <Link to={`/product/${product._id}`}>
                      <img
                        src={
                          product.photo?.startsWith("http")
                            ? product.photo
                            : `/uploads/${product.photo}`
                        }
                        alt={product.name}
                      />
                    </Link>

                    <button
                      className="wishlist-remove"
                      title="Remove from wishlist"
                      onClick={() => handleRemove(product._id)}>
                      ♥
                    </button>

                    {Number(product.quantity) <= 0 && (
                      <span className="wishlist-stock-label">Out of Stock</span>
                    )}
                  </div>

                  <div className="wishlist-content">
                    <span className="wishlist-category">
                      {product.category}
                    </span>

                    <Link
                      to={`/product/${product._id}`}
                      className="wishlist-product-link">
                      <h3>{product.name}</h3>
                    </Link>

                    <p className="wishlist-description">
                      {product.description?.length > 75
                        ? product.description.substring(0, 75) + "..."
                        : product.description}
                    </p>

                    <div className="wishlist-bottom">
                      <div className="wishlist-price">
                        <span>PRICE</span>
                        <strong>₹{product.price}</strong>
                      </div>

                      <button
                        className="wishlist-cart-btn"
                        onClick={() => handleAddToCart(product)}
                        disabled={Number(product.quantity) <= 0}>
                        {Number(product.quantity) <= 0
                          ? "Unavailable"
                          : "Add to Cart"}
                        {Number(product.quantity) > 0 && <span> →</span>}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="wishlist-footer">
              <p>Every flower has a story. Make yours beautiful. ♡</p>

              <Link to="/allproducts">Continue Shopping →</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
