import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import {
  FaShoppingCart,
  FaHeart,
  FaRegHeart,
  FaSearch,
  FaTh,
  FaThLarge,
  FaBars,
} from "react-icons/fa";

import "./allproducts.css";
import { addToCart } from "../../app/cartSlice";
import { addWishlistItem, removeWishlistItem } from "../../app/wishListSlice";

export default function AllProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("oldest");
  const [availability, setAvailability] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [priceReady, setPriceReady] = useState(false);
  const [gridSize, setGridSize] = useState(3);
  const [showFilters, setShowFilters] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, token } = useSelector((state) => state.auth);
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_PRODUCT}/`,
        );

        if (data.success) {
          setProducts(data.products);

          const prices = data.products.map((p) => Number(p.price) || 0);
          const lowest = prices.length ? Math.min(...prices) : 0;
          const highest = prices.length ? Math.max(...prices) : 0;

          setMinPrice(lowest);
          setMaxPrice(highest);
          setPriceReady(true);
        }
      } catch (error) {
        console.error("Unable to load products:", error);
      }
    };

    getProducts();
  }, []);

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category).filter(Boolean))],
    [products],
  );

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search by product name or category
    if (search.trim()) {
      const term = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name?.toLowerCase().includes(term) ||
          p.category?.toLowerCase().includes(term) ||
          p.description?.toLowerCase().includes(term),
      );
    }

    // Availability filter
    if (availability === "in") {
      result = result.filter((p) => Number(p.quantity) > 0);
    } else if (availability === "out") {
      result = result.filter((p) => Number(p.quantity) <= 0);
    }

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Price filter
    if (priceReady) {
      result = result.filter((p) => {
        const price = Number(p.price) || 0;
        return price >= minPrice && price <= maxPrice;
      });
    }

    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        case "price-low":
          return Number(a.price) - Number(b.price);
        case "price-high":
          return Number(b.price) - Number(a.price);
        case "name":
          return (a.name || "").localeCompare(b.name || "");
        default:
          return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
      }
    });

    return result;
  }, [
    products,
    search,
    availability,
    selectedCategory,
    minPrice,
    maxPrice,
    priceReady,
    sortBy,
  ]);

  const handleWishlist = async (product) => {
    if (!user || !token) {
      const result = await Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to manage your wishlist.",
        confirmButtonText: "Login",
      });

      if (result.isConfirmed) navigate("/login");
      return;
    }

    const isWishlisted = wishlistItems.some((item) => item._id === product._id);

    const result = isWishlisted
      ? await dispatch(removeWishlistItem(product._id))
      : await dispatch(addWishlistItem(product));

    const succeeded = isWishlisted
      ? removeWishlistItem.fulfilled.match(result)
      : addWishlistItem.fulfilled.match(result);

    Swal.fire({
      toast: true,
      position: "top-end",
      icon: succeeded ? "success" : "error",
      title: succeeded
        ? isWishlisted
          ? "Removed from wishlist"
          : "Added to wishlist"
        : result.payload || "Something went wrong",
      showConfirmButton: false,
      timer: 2000,
    });
  };

  const handleAddToCart = (product) => {
    if (Number(product.quantity) <= 0) {
      Swal.fire(
        "Out of Stock",
        "This product is currently unavailable.",
        "warning",
      );
      return;
    }

    dispatch(addToCart(product));

    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: `${product.name} added to cart`,
      showConfirmButton: false,
      timer: 2000,
    });
  };

  const clearFilters = () => {
    setSearch("");
    setAvailability("all");
    setSelectedCategory("all");
    if (products.length) {
      const prices = products.map((p) => Number(p.price) || 0);
      setMinPrice(Math.min(...prices));
      setMaxPrice(Math.max(...prices));
    }
  };

  const handleBuyNow = (product) => {
    if (Number(product.quantity) <= 0) {
      Swal.fire(
        "Out of Stock",
        "This product is currently unavailable.",
        "warning",
      );
      return;
    }

    dispatch(addToCart(product));
    navigate("/cart");
  };

  return (
    <div className="shop-page">
      <div className="shop-toolbar">
        <button
          className="filter-toggle"
          onClick={() => setShowFilters(!showFilters)}>
          <FaBars /> FILTER
        </button>

        <div className="grid-options">
          <button
            className={gridSize === 2 ? "active" : ""}
            onClick={() => setGridSize(2)}
            title="Two columns">
            <FaThLarge />
          </button>
          <button
            className={gridSize === 3 ? "active" : ""}
            onClick={() => setGridSize(3)}
            title="Three columns">
            <FaTh />
          </button>
          <button
            className={gridSize === 4 ? "active" : ""}
            onClick={() => setGridSize(4)}
            title="Four columns">
            <FaBars />
          </button>
        </div>

        <div className="shop-search">
          <FaSearch />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="shop-sort">
          <label htmlFor="sortProducts">Sort by:</label>
          <select
            id="sortProducts"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}>
            <option value="oldest">Date, old to new</option>
            <option value="newest">Date, new to old</option>
            <option value="price-low">Price, low to high</option>
            <option value="price-high">Price, high to low</option>
            <option value="name">Name, A to Z</option>
          </select>
        </div>

        <span className="product-count">
          {filteredProducts.length} Products
        </span>
      </div>

      <div className={`shop-layout ${showFilters ? "" : "filters-hidden"}`}>
        {showFilters && (
          <aside className="shop-sidebar">
            <div className="filter-heading">
              <span>FILTER</span>
              <button onClick={clearFilters}>Clear all</button>
            </div>

            <div className="filter-section">
              <h4>Price</h4>

              <div className="price-range-values">
                <span>₹{minPrice.toLocaleString("en-IN")}</span>
                <span>₹{maxPrice.toLocaleString("en-IN")}</span>
              </div>

              <div className="price-range-container">
                <div className="price-range-track">
                  <div
                    className="price-range-progress"
                    style={{
                      left: `${
                        maxPrice ===
                        Math.min(...products.map((p) => Number(p.price)))
                          ? 0
                          : ((minPrice -
                              Math.min(
                                ...products.map((p) => Number(p.price)),
                              )) /
                              (Math.max(
                                ...products.map((p) => Number(p.price)),
                              ) -
                                Math.min(
                                  ...products.map((p) => Number(p.price)),
                                ))) *
                            100
                      }%`,
                      right: `${
                        maxPrice === minPrice
                          ? 0
                          : ((Math.max(
                              ...products.map((p) => Number(p.price)),
                            ) -
                              maxPrice) /
                              (Math.max(
                                ...products.map((p) => Number(p.price)),
                              ) -
                                Math.min(
                                  ...products.map((p) => Number(p.price)),
                                ))) *
                            100
                      }%`,
                    }}
                  />
                </div>

                <input
                  type="range"
                  min={
                    products.length
                      ? Math.min(...products.map((p) => Number(p.price)))
                      : 0
                  }
                  max={
                    products.length
                      ? Math.max(...products.map((p) => Number(p.price)))
                      : 100
                  }
                  value={minPrice}
                  onChange={(e) =>
                    setMinPrice(Math.min(Number(e.target.value), maxPrice))
                  }
                  className="price-range-input"
                />

                <input
                  type="range"
                  min={
                    products.length
                      ? Math.min(...products.map((p) => Number(p.price)))
                      : 0
                  }
                  max={
                    products.length
                      ? Math.max(...products.map((p) => Number(p.price)))
                      : 100
                  }
                  value={maxPrice}
                  onChange={(e) =>
                    setMaxPrice(Math.max(Number(e.target.value), minPrice))
                  }
                  className="price-range-input"
                />
              </div>

              <div className="price-inputs">
                <label>
                  ₹
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) =>
                      setMinPrice(
                        Math.min(Math.max(0, Number(e.target.value)), maxPrice),
                      )
                    }
                  />
                </label>

                <label>
                  ₹
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) =>
                      setMaxPrice(Math.max(minPrice, Number(e.target.value)))
                    }
                  />
                </label>
              </div>
            </div>

            {/* <div className="filter-section">
              <h4>Price</h4>

              <div className="price-inputs">
                <label>
                  <span>₹</span>
                  <input
                    type="number"
                    value={minPrice}
                    min="0"
                    max={maxPrice}
                    onChange={(e) =>
                      setMinPrice(Math.max(0, Number(e.target.value)))
                    }
                  />
                </label>

                <label>
                  <span>₹</span>
                  <input
                    type="number"
                    value={maxPrice}
                    min={minPrice}
                    onChange={(e) =>
                      setMaxPrice(Math.max(minPrice, Number(e.target.value)))
                    }
                  />
                </label>
              </div>
            </div> */}

            <div className="filter-section">
              <h4>Category</h4>

              <label className="filter-option">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === "all"}
                  onChange={() => setSelectedCategory("all")}
                />
                All categories
              </label>

              {categories.map((category) => (
                <label className="filter-option" key={category}>
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === category}
                    onChange={() => setSelectedCategory(category)}
                  />
                  {category}
                </label>
              ))}
            </div>
          </aside>
        )}

        <main className="shop-products">
          <div className="shop-results-heading">
            <span>Our Collection</span>
            <span>{filteredProducts.length} products found</span>
          </div>

          <div className={`product-grid grid-${gridSize}`}>
            {filteredProducts.map((product) => {
              const isWishlisted = wishlistItems.some(
                (item) => item._id === product._id,
              );

              return (
                <div className="shop-product-card" key={product._id}>
                  <div className="shop-product-image">
                    <NavLink to={`/product/${product._id}`}>
                      <img
                        src={
                          product.photo?.startsWith("http")
                            ? product.photo
                            : `/uploads/${product.photo}`
                        }
                        alt={product.name}
                      />
                    </NavLink>

                    {Number(product.quantity) <= 0 && (
                      <span className="out-stock-label">Out of Stock</span>
                    )}

                    <button
                      className="shop-wishlist-icon"
                      onClick={() => handleWishlist(product)}
                      title="Wishlist">
                      {isWishlisted ? <FaHeart /> : <FaRegHeart />}
                    </button>

                    <div className="product-bottom-actions">
                      <button
                        className="buy-now-btn"
                        onClick={() => handleBuyNow(product)}
                        disabled={Number(product.quantity) <= 0}
                        title="Buy Now">
                        Buy Now
                      </button>

                      <button
                        className="shop-cart-icon"
                        onClick={() => handleAddToCart(product)}
                        disabled={Number(product.quantity) <= 0}
                        title="Add to Cart">
                        <FaShoppingCart />
                      </button>
                    </div>
                  </div>

                  <div className="shop-product-info">
                    <span className="shop-product-category">
                      {product.category}
                    </span>

                    <NavLink
                      to={`/product/${product._id}`}
                      className="shop-product-name">
                      {product.name}
                    </NavLink>

                    <p className="shop-product-price">
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-products">
              <h3>No products found</h3>
              <p>Try changing your search or filters.</p>
              <button onClick={clearFilters}>Clear Filters</button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
