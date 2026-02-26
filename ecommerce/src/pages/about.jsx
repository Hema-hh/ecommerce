import React from "react";
import "./about.css";

const About = () => {
    return (
    <div className="about-page">

      {/* TOP HERO SECTION */}
        <section className="about-hero">
        <div className="hero-left">
            <h1>Get The Skin You Want To Feel</h1>
            <p>
            Discover premium skincare, makeup and beauty essentials
            crafted to enhance your natural glow.
            </p>
            <button className="hero-btn">Shop Now</button>
        </div>

        <div className="hero-right">
            <img
            src="https://static.vecteezy.com/system/resources/thumbnails/038/804/789/small_2x/ai-generated-women-using-brushes-for-makeup-free-photo.jpg"
            alt="Beauty Model"
            className="hero-img"
            />
        </div>
        </section>

      {/* PRODUCT HIGHLIGHTS */}
        <section className="product-highlights">
        <h2>ABOUT OUR PRODUCT</h2>

        <div className="highlight-container">

            <div className="highlight-card">
            <img src="https://png.pngtree.com/thumb_back/fw800/background/20230518/pngtree-cosmetics-and-skin-care-products-on-a-pink-background-image_2536842.jpg" alt="Skincare" />
            <h3>Skincare</h3>
            <p>Our skincare range is designed to nourish, protect, and enhance your
        natural glow. From hydrating moisturizers to gentle cleansers and
        rejuvenating serums, we ensure healthy and radiant skin every day..</p>
            </div>

            <div className="highlight-card">
            <img src="https://png.pngtree.com/thumb_back/fh260/background/20230425/pngtree-selection-of-makeup-products-on-a-dark-background-image_2549756.jpg" alt="Makeup" />
            <h3>Makeup</h3>
        <p> Discover long-lasting lipsticks, flawless foundations, vibrant eye
        palettes, and more. Our makeup products are crafted to enhance your
        beauty while keeping your skin comfortable and confident.</p>
            </div>

            <div className="highlight-card">
            <img src="https://tse3.mm.bing.net/th/id/OIP.xWAEe6CopFB-oeFKbFa0nAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Fragrance" />
            <h3>Fragrance</h3>
            <p> Discover long-lasting lipsticks, flawless foundations, vibrant eye
        palettes, and more. Our makeup products are crafted to enhance your
        beauty while keeping your skin comfortable and confident.</p>
            </div>

            <div className="highlight-card">
            <img src="https://cdn.shopify.com/s/files/1/0069/6470/7389/files/191_86d4aceb-1240-419d-82fd-5d1590f95b4b_1024x1024.jpg?v=1660658461" alt="Haircare" />
            <h3>Haircare</h3>
            <p>Strengthen and revitalize your hair with our premium shampoos,
        conditioners, and hair treatments. We help you achieve smooth, shiny,
        and healthy-looking hair effortlessly..</p>
            </div>

        </div>
        </section>
        <section className="about-section">
        <h2>Our Story</h2>
        <p>
            Founded with a passion for beauty and self-care, Glow Essence was
            created to bring together premium skincare, makeup, fragrance,
            and haircare products under one roof. We carefully curate products
            that suit different skin types, tones, and styles.
        </p>
        </section>

        <section className="about-section">
        <h2>What We Offer</h2>

        <div className="about-services">
            <div className="service-card">
            <h3>Skincare</h3>
            <p>
                Gentle and effective formulas designed to cleanse, hydrate,
                and give your skin a natural glow.
            </p>
            </div>

            <div className="service-card">
            <h3>Makeup</h3>
            <p>
                High-performance makeup products that enhance your natural beauty
                and boost confidence.
            </p>
            </div>

            <div className="service-card">
            <h3>Fragrance</h3>
            <p>
                Elegant and long-lasting scents that leave a memorable impression.
            </p>
            </div>

            <div className="service-card">
            <h3>Haircare</h3>
            <p>
                Nourishing solutions for healthy, shiny, and beautiful hair.
            </p>
            </div>
        </div>
        </section>

        <section className="about-section">
        <h2>Our Promise</h2>
            <p>✔ Premium Quality Products</p>
            <p>✔ Skin-Friendly & Safe Ingredients</p>
            <p>✔ Affordable Luxury</p>
            <p>✔ Customer Satisfaction First</p>
        </section>
        
            <h2>Thank you for choosing Glow Essence</h2> 
<p>Let’s celebrate beauty together —because you deserve to shine every day.</p>
    </div>
    );
};
export default About;