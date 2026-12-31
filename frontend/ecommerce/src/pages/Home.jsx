import React from "react";
import { NavLink } from "react-router-dom";
import "./home.css";
import hero from "../assets/logo.png";
import rose from "../assets/roses.jpg";
import bouquet from "../assets/bouquet.jpg";
import bouquet2 from "../assets/bouquet-section.png";
import gift from "../assets/gift.jpg";
import img1 from "../assets/pot.jpg";
import img2 from "../assets/pot2.jpg";
import img3 from "../assets/pot3.jpg";
import img4 from "../assets/pot4.jpg";
import banner from "../assets/editorial.png";

import img6 from "../assets/pot5.jpg";
import img7 from "../assets/pot6.jpg";
import img8 from "../assets/pot7.jpg";
import img9 from "../assets/pot8.jpg";
import wedding from "../assets/wedding.jpg";
import { FaArrowRight, FaRegHeart } from "react-icons/fa";

export default function Home() {
  const collections = [
    {
      id: 1,
      image: rose,
      title: "The Rose Edit",
      subtitle: "Timeless romance",
      large: true,
    },
    {
      id: 2,
      image: bouquet,
      title: "Blanc Rouge",
      subtitle: "Pure elegance",
    },
    {
      id: 3,
      image: gift,
      title: "Special Occasions",
      subtitle: "Midnight mood",
    },
  ];

  const center = [
    {
      id: 1,
      image: img1,
      title: "Noir Velvet",
      price: "$300",
    },
    {
      id: 2,
      image: img2,
      title: "Velvet Blush",
      price: "$280",
    },
    {
      id: 3,
      image: img3,
      title: "Golden Reverie",
      price: "$120",
    },
    {
      id: 4,
      image: img4,
      title: "Light Nightmare",
      price: "$240",
    },
  ];

  const bottom = [
    {
      id: 1,
      image: img6,
      name: "Noir Velvet",
      price: "$300",
    },
    {
      id: 2,
      image: img7,
      name: "Velvet Blush",
      price: "$280",
    },
    {
      id: 3,
      image: img8,
      name: "Golden Reverie",
      price: "$120",
    },
    {
      id: 4,
      image: img9,
      name: "Light Nightmare",
      price: "$240",
    },
  ];

  return (
    <>
      <section className="hero">
        <div className="row g-0 align-items-center">
          <div className="col-lg-6 hero-left">
            <div className="glass-overlay"></div>
            <div className="hero-content">
              <p className="subtitle">MODERN FASHION • NEW COLLECTION</p>

              <h1>
                Maison <br />
                Rouge
              </h1>

              <p>
                Discover timeless fashion pieces crafted for elegance and
                confidence.
              </p>

              <NavLink className="hero-btn" to="/allproducts">
                Explore Collection
              </NavLink>
            </div>
          </div>

          <div className="col-lg-6 hero-right"></div>
        </div>
      </section>

      <section className="philosophy">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <span className="section-tag">
                <span className="line"></span>
                PHILOSOPHY
              </span>

              <h2>
                Flowers as <br />
                Architecture
              </h2>

              <NavLink className="story-btn" to="ourstory">
                Discover our story →
              </NavLink>
            </div>

            <div className="col-lg-6">
              <div className="quote-box">
                "Each bouquet is designed to be remembered long after the moment
                has passed."
              </div>

              <p>
                Inspired by timeless beauty and contemporary design, Maison
                Rouge creates elegant floral collections that transform every
                occasion into a memorable experience. Every arrangement is
                handcrafted with precision, creativity and passion.
              </p>
            </div>
          </div>
        </div>

        <div className="marquee">
          <div className="marquee-content">
            <span>Maison Rouge</span>
            <span>Flower Atelier</span>
            <span>Luxury Fashion</span>
            <span>Maison Rouge</span>
            <span>Flower Atelier</span>
            <span>Luxury Fashion</span>

            {/* Duplicate for seamless loop */}
            <span>Maison Rouge</span>
            <span>Flower Atelier</span>
            <span>Luxury Fashion</span>
            <span>Maison Rouge</span>
            <span>Flower Atelier</span>
            <span>Luxury Fashion</span>
          </div>
        </div>
      </section>

      <section className="collection-section">
        <div className="container">
          <div className="section-tag">
            <span className="line"></span>
            COLLECTIONS
          </div>

          <h2>Bouquets that Stay with You</h2>

          <div className="row g-4 mt-4">
            {collections.map((item) => (
              <div
                className={item.large ? "col-lg-6" : "col-lg-3"}
                key={item.id}>
                <div className="collection-card">
                  <div className="img-card">
                    {" "}
                    <img src={item.image} alt={item.title} />
                  </div>

                  <div className="collection-content">
                    <span>FLORAL BEAUTY</span>

                    <h4>{item.title}</h4>

                    <p>{item.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="collection-btn">View all collections →</button>
        </div>
      </section>

      <section
        className="bouquet-section"
        style={{ backgroundImage: `url(${bouquet2})` }}>
        <div className="bouquet-overlay">
          <span className="bouquet-subtitle">SIGNATURE BOUQUETS</span>

          <h2>
            The Bouquet <br />
            Edit
          </h2>

          <button className="bouquet-btn">Shop Now →</button>
        </div>
      </section>

      <section className="seasonal">
        <div className="container">
          <div className="section-tag">
            <span className="line"></span>
            SEASONAL
          </div>

          <div className="row g-4">
            {center.map((item) => (
              <div className="col-lg-3 col-md-6" key={item.id}>
                <div className="season-card">
                  <button className="wishlist-btn">
                    <FaRegHeart />
                  </button>

                  <div className="season-img">
                    <img src={item.image} alt={item.title} />
                  </div>

                  <div className="season-content">
                    <h4>{item.title}</h4>

                    <span>{item.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="editorial-banner"
        style={{ backgroundImage: `url(${banner})` }}>
        <div className="editorial-overlay"></div>

        <div className="container h-100 d-flex align-items-end">
          <div className="editorial-content">
            <span>Rouge Privé</span>
          </div>
        </div>
      </section>

      <section className="featured">
        <div className="container">
          <div className="row g-4">
            {bottom.map((item) => (
              <div className="col-lg-3 col-md-6" key={item.id}>
                <div className="bottom-card">
                  <button className="wishlist">
                    <FaRegHeart />
                  </button>

                  <div className="bottom-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="bottom-info">
                    <h5>{item.name}</h5>

                    <p>{item.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="collection-btn">
            View all collections <FaArrowRight />
          </button>
        </div>
      </section>

      <section className="wedding-section">
        <div className="container">
          <div className="row align-items-center g-5">
            {/* Left Content */}
            <div className="col-lg-5">
              <div className="section-tag">
                <span className="line"></span>
                WEDDING FLOWERS
              </div>

              <h2>
                Designed for Your
                <br />
                Meaningful Day
              </h2>

              <p className="wedding-desc">
                We create bespoke floral arrangements for weddings—from the
                bridal bouquet to the full reception. Every detail considered,
                every bloom chosen with intention.
              </p>

              <div className="service-item">
                <div className="service-line"></div>

                <div>
                  <h5>Private Consultation</h5>
                  <p>We meet, we listen, we design around your vision.</p>
                </div>
              </div>

              <div className="service-item">
                <div className="service-line"></div>

                <div>
                  <h5>Full Ceremony & Reception</h5>
                  <p>Bouquets, table arrangements, arches and more.</p>
                </div>
              </div>

              <div className="service-item">
                <div className="service-line"></div>

                <div>
                  <h5>Same-Day Delivery</h5>
                  <p>Fresh, on time, exactly as agreed.</p>
                </div>
              </div>

              <button className="consult-btn">
                Book a Consultation <FaArrowRight />
              </button>
            </div>

            {/* Right Image */}

            <div className="col-lg-7">
              <div className="wedding-image">
                <img src={wedding} alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
