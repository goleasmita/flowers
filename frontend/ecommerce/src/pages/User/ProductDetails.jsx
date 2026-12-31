import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import Swal from "sweetalert2";

import { addToCart } from "../../app/cartSlice";
import "./productdetail.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);

  const getProduct = async () => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_PRODUCT}/${id}`,
      );

      if (data.success) {
        setProduct(data.product);
      }
    } catch (error) {
      console.log("Product fetch error:", error);
    }
  };

  useEffect(() => {
    getProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (Number(product.quantity) <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Out of Stock!",
        text: "This product is currently unavailable.",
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

  if (!product) {
    return (
      <div className="text-center py-5">
        <h3>Loading...</h3>
      </div>
    );
  }

  return (
    <div className="container product-details-page py-5 mt-2">
      <button className="back-btn mb-2" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="row align-items-center">
        <div className="col-lg-6">
          <div className="details-image-box">
            <img
              src={
                product.photo?.startsWith("http")
                  ? product.photo
                  : `/uploads/${product.photo}`
              }
              alt={product.name}
            />
          </div>
        </div>

        <div className="col-lg-6">
          <span className="details-category">{product.category}</span>

          <h2 className="details-name mt-3">{product.name}</h2>

          <h3 className="details-price">₹{product.price}</h3>

          <p className="details-stock">Stock: {product.quantity}</p>

          <p className="details-description">{product.description}</p>

          <button
            className="details-cart-btn"
            onClick={handleAddToCart}
            disabled={Number(product.quantity) <= 0}>
            {Number(product.quantity) <= 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
