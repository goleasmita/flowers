import axios from "axios";
import React, { useEffect, useState } from "react";
import "./allproducts.css";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../app/cartSlice";
import Swal from "sweetalert2";
import { addToWishlist, removeFromWishlist } from "../../app/wishListSlice";
import { GiShoppingCart } from "react-icons/gi";

export default function AllProducts() {
  const [products, setProducts] = useState([]);

  const dispatch = useDispatch();

  const getProducts = async () => {
    try {
      console.log(import.meta.env.VITE_API_PRODUCT);
      console.log(`${import.meta.env.VITE_API_PRODUCT}/`);
      const { data } = await axios.get(`${import.meta.env.VITE_API_PRODUCT}/`);

      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // wish list

  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);

  return (
    <div className="container py-5 flowers-page">
      <div className="text-center mb-2">
        <h2 className="flowers-heading">Our Fresh Flowers</h2>
        <p className="flowers-subheading">
          Choose from our beautiful collection of fresh flowers.
        </p>
      </div>

      <div className="row">
        {products.map((product) => (
          <div
            className="col-xl-3 col-lg-4 col-md-6 col-sm-6 mb-4"
            key={product._id}>
            <div className="flower-box h-100">
              <button
                className="wishlist-btn"
                onClick={() => {
                  const isWishlisted = wishlistItems.some(
                    (item) => item._id === product._id,
                  );

                  if (isWishlisted) {
                    dispatch(removeFromWishlist(product._id));

                    Swal.fire({
                      toast: true,
                      position: "top-end",
                      icon: "info",
                      title: "Removed from wishlist",
                      showConfirmButton: false,
                      timer: 1500,
                    });
                  } else {
                    dispatch(addToWishlist(product));

                    Swal.fire({
                      toast: true,
                      position: "top-end",
                      icon: "success",
                      title: "Added to wishlist ❤️",
                      showConfirmButton: false,
                      timer: 1500,
                    });
                  }
                }}>
                {wishlistItems.some((item) => item._id === product._id)
                  ? "♥"
                  : "♡"}
              </button>
              <div className="flower-image-wrapper">
                <NavLink to={`/product/${product._id}`}>
                  <img
                    src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${product.photo}`}
                    alt={product.name}
                    className="flower-image"
                  />
                </NavLink>

                <button
                  className="image-cart-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    dispatch(addToCart(product));

                    Swal.fire({
                      toast: true,
                      position: "top-end",
                      icon: "success",
                      title: `${product.name} added to cart`,
                      showConfirmButton: false,
                      timer: 2000,
                      timerProgressBar: true,
                    });
                  }}>
                  <GiShoppingCart />
                </button>
              </div>
              <div className="flower-content d-flex flex-column">
                <h5 className="flower-name">{product.name}</h5>

                <p className="flower-desc flex-grow-1">
                  {product.description.length > 40
                    ? product.description.substring(0, 40) + "..."
                    : product.description}
                </p>

                <span className="flower-tag">{product.category}</span>
                {/* <button
                  className="flower-cart-btn mt-auto"
                  onClick={() => {
                    dispatch(addToCart(product));

                    Swal.fire({
                      toast: true,
                      position: "top-end",
                      icon: "success",
                      title: `${product.name} added to cart`,
                      showConfirmButton: false,
                      timer: 2000,
                      timerProgressBar: true,
                    });
                  }}>
                  <GiShoppingCart />
                </button> */}

                <h4 className="flower-price">₹{product.price}</h4>

                <p className="flower-stock">Stock : {product.quantity}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
