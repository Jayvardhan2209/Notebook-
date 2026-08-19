import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      <div className="contact-container">

        <h1>Contact Us</h1>

        <p className="contact-intro">
          Have a question or feedback? Feel free to get in touch with us.
        </p>

        <div className="contact-box">

          <div className="contact-info">
            <h2>Get in Touch</h2>

            <p>
              📧 Email: support@inotebook.com
            </p>

            <p>
              📱 Phone: +91 98765 43210
            </p>

            <p>
              📍 Location: India
            </p>
          </div>

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Contact;
