import React from "react";
import "./contact.css";

function Contact() {
    return (
    <div className="contact-box">
    
    <div className="left-section">
    <h1>Get In Touch</h1>
    <p>We would love to hear from you 💕</p>

    <form className="contact-form">
    ...
    </form>


        <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="text" placeholder="Subject" />
            <textarea placeholder="Your Message..." rows="5"></textarea>

            <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
            <p>📍 Villiyanur, Puducherry</p>
            <p>📞 +91 98765 43210</p>
            <p>📧 beautycosmetics@gmail.com</p>
        </div>
        </div>
    </div>
    );
}

export default Contact;