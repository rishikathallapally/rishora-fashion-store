
import { useState } from "react";
import getStoredArray from "../utils/storage";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setError("Please fill in all fields.");
      setSuccess("");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      setSuccess("");
      return;
    }

    const previousMessages = getStoredArray("messages");

    localStorage.setItem(
      "messages",
      JSON.stringify([
        ...previousMessages,
        { ...formData, id: Date.now() },
      ])
    );

    setSuccess(
      "Thank you! Your message has been saved in this demo."
    );
    setError("");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <p className="contact-hero__eyebrow">
          WE'D LOVE TO HEAR FROM YOU
        </p>

        <h1 className="contact-hero__title">
          Contact RISHORA
        </h1>

        <p className="contact-hero__description">
          Have a question or need assistance?
          Send us a message and we'd be happy to help.
        </p>
      </section>

      <div className="contact-content">
        <section className="contact-info">
          <p className="contact-info__eyebrow">
            LET'S CONNECT
          </p>

          <h2 className="contact-info__title">
            Get In Touch
          </h2>

          <p className="contact-info__description">
            Whether you have a question about our collections
            or need help with your order, we're here to help.
          </p>

          <div className="contact-info__item">
            <p className="contact-info__label">
              Email Address
            </p>

            <p className="contact-info__value">
              support@rishora.com
            </p>
          </div>

          <div className="contact-info__item">
            <p className="contact-info__label">
              Customer Support
            </p>

            <p className="contact-info__value">
              Monday – Saturday
            </p>
          </div>
        </section>

        <section className="contact-form-wrap">
          <h2 className="contact-form__title">
            Send Us a Message
          </h2>

          <form className="contact-form" onSubmit={handleSubmit} aria-label="Contact form">
            <div className="contact-form__group">
              <label className="contact-form__label" htmlFor="contact-name">
                Full Name
              </label>

              <input
                id="contact-name"
                className="contact-form__input"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form__group">
              <label className="contact-form__label" htmlFor="contact-email">
                Email Address
              </label>

              <input
                id="contact-email"
                className="contact-form__input"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form__group">
              <label className="contact-form__label" htmlFor="contact-subject">
                Subject
              </label>

              <input
                id="contact-subject"
                className="contact-form__input"
                name="subject"
                type="text"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form__group">
              <label className="contact-form__label" htmlFor="contact-message">
                Your Message
              </label>

              <textarea
                id="contact-message"
                className="contact-form__textarea"
                name="message"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {error && (
              <p className="contact-form__error" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="contact-form__success" role="status">
                {success}
              </p>
            )}

            <button
              className="contact-form__button"
              type="submit"
            >
              Send Message
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default Contact;
