import React from "react";
import { Link } from "react-router-dom";
import "./ourstory.css";
import story from "../../assets/story2.jpg";
import story2 from "../../assets/story3.png";
import story6 from "../../assets/story_bottom.png";

export default function OurStory() {
  return (
    <main className="our-story-page">
      {/* HERO SECTION */}
      <section className="story-hero">
        <div className="story-hero-content">
          <span className="story-eyebrow">✦ THE ART OF GIVING FLOWERS ✦</span>

          <h1>
            Where Flowers
            <br />
            Become <span>Feelings.</span>
          </h1>

          <p>
            Every bloom has a meaning, every bouquet tells a story. We bring
            nature's beauty closer to your most precious moments.
          </p>

          <div className="story-hero-actions">
            <Link to="/allproducts" className="story-btn">
              Explore Collection <span>↗</span>
            </Link>
            <span className="story-handwritten">Made with love, always.</span>
          </div>
        </div>

        <div className="story-hero-visual">
          <div className="story-image-frame">
            <img src={story} alt="Elegant floral bouquet" />
          </div>

          <div className="story-floating-note">
            <span>✿</span>
            <div>
              <strong>A little beauty</strong>
              <small>For every beautiful moment</small>
            </div>
          </div>

          <div className="story-hero-number">01 / OUR STORY</div>
        </div>

        <div className="story-hero-decoration">FLOWERS</div>
      </section>

      {/* INTRODUCTION */}
      <section className="story-intro">
        <span className="story-eyebrow">A STORY THAT BLOOMS</span>

        <h2>
          Some feelings are too beautiful
          <br />
          <span>to be expressed in words.</span>
        </h2>

        <div className="story-intro-bottom">
          <span className="story-flower-symbol">✿</span>
          <p>
            That's where flowers come in. They say what the heart feels,
            celebrate what matters, and turn ordinary days into unforgettable
            memories.
          </p>
          <span className="story-flower-symbol">✿</span>
        </div>
      </section>

      {/* OUR BEGINNING */}
      <section className="story-beginning">
        <div className="story-beginning-visual">
          <img src={story2} alt="Beautiful flowers" />
          <div className="story-image-caption">
            <span>EST. WITH LOVE</span>
            <strong>Our beautiful beginning</strong>
          </div>
        </div>

        <div className="story-beginning-content">
          <span className="story-eyebrow">01 — OUR BEGINNING</span>

          <h2>
            It Started With
            <br />A Love For <span>Flowers.</span>
          </h2>

          <p>
            Our journey began with a simple idea: to make people feel special
            through the timeless beauty of flowers.
          </p>

          <p>
            We believe that a thoughtfully chosen bouquet can express love,
            bring comfort, celebrate happiness, and create memories that last
            forever.
          </p>

          <p>
            Every arrangement is inspired by the beauty of nature and the
            emotions that make every moment meaningful.
          </p>

          <Link to="/allproducts" className="story-text-link">
            Discover our flowers <span>→</span>
          </Link>
        </div>
      </section>

      {/* QUOTE */}
      <section className="story-quote">
        <span className="story-quote-mark">“</span>
        <h2>
          Flowers are the beautiful
          <br />
          words <span>nature</span> never says.
        </h2>
        <div className="story-quote-line"></div>
        <p>THE LANGUAGE OF FLOWERS</p>
        <span className="story-quote-flower">✿</span>
      </section>

      {/* VALUES */}
      <section className="story-values-section">
        <div className="story-section-heading">
          <span className="story-eyebrow">02 — WHAT MAKES US SPECIAL</span>
          <h2>
            Our Little World of <span>Flowers.</span>
          </h2>
          <p>
            More than beautiful arrangements, it's the love behind every detail.
          </p>
        </div>

        <div className="story-values">
          <article className="story-value-card">
            <span className="story-card-number">01</span>
            <div className="story-value-icon">✿</div>
            <h3>Beauty in Every Bloom</h3>
            <p>
              We celebrate the natural charm of flowers and the beauty they
              bring to every occasion.
            </p>
            <span className="story-card-bottom">THE BEAUTY OF NATURE</span>
          </article>

          <article className="story-value-card story-value-featured">
            <span className="story-card-number">02</span>
            <div className="story-value-icon">♡</div>
            <h3>Made with Love</h3>
            <p>
              Every bouquet is a thoughtful expression of love, happiness, care,
              and affection.
            </p>
            <span className="story-card-bottom">A TOUCH OF LOVE</span>
          </article>

          <article className="story-value-card">
            <span className="story-card-number">03</span>
            <div className="story-value-icon">❀</div>
            <h3>Moments That Matter</h3>
            <p>
              From little surprises to big celebrations, flowers make meaningful
              moments even more special.
            </p>
            <span className="story-card-bottom">MEMORIES THAT LAST</span>
          </article>
        </div>
      </section>

      {/* IMAGE BANNER */}
      <section className="story-image-banner">
        <img src={story6} alt="Beautiful floral arrangement" />
        <div className="story-banner-overlay">
          <span>BEAUTY IS IN EVERY DETAIL</span>
          <h2>
            A Bloom for Every
            <br />
            <em>Beautiful Moment.</em>
          </h2>
          <Link to="/allproducts" className="story-banner-btn">
            Find Your Perfect Bouquet →
          </Link>
        </div>
      </section>

      {/* OUR PROMISE */}
      <section className="story-promise">
        <div className="story-promise-decoration">✿</div>

        <span className="story-eyebrow">03 — A PROMISE FROM US</span>

        <h2>
          Let Every Bloom
          <br />
          Speak From The <span>Heart.</span>
        </h2>

        <p>
          Thank you for being a part of our journey. We look forward to bringing
          more smiles, spreading more love, and making your beautiful moments
          even more memorable.
        </p>

        <Link to="/products" className="story-btn">
          Shop Our Collection <span>↗</span>
        </Link>

        <div className="story-signature">With love, always ♡</div>
      </section>
    </main>
  );
}
