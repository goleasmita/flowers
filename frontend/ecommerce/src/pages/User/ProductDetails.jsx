import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./productdetail.css";

export default function ProductDetails() {
  const { id } = useParams();

  console.log("ID:", id);
  const navigate = useNavigate();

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
      console.log(error);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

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
              src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${product.photo}`}
              alt={product.name}
              className="details-image"
            />
          </div>
        </div>

        <div className="col-lg-6">
          <span className="details-category">{product.category}</span>

          <h2 className="details-name mt-3">{product.name}</h2>

          <h3 className="details-price">₹{product.price}</h3>

          <p className="details-stock">Stock : {product.quantity}</p>

          <p className="details-description">{product.description}</p>

          <button className="details-cart-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
