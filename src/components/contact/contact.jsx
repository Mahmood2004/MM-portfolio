import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import styles from "./contact.module.css";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaArrowRight,
} from "react-icons/fa";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    emailjs
      .send(
        "service_q2j1qfu",
        "template_8tkrg3n",
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "fc3a_vfRoc6mlo2uo",
      )
      .then(() => {
        setLoading(false);
        setSuccess(true);

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });

        setTimeout(() => setSuccess(false), 4000);
      })
      .catch(() => {
        setLoading(false);
        alert("Failed to send message. Try again.");
      });
  };

  return (
    <>
      {/* Contact Section*/}
      <section className={styles.contact} id="contact">
        <div className={styles.contactTitle}>
          <h1>Get In Touch</h1>
          <div className={styles.underline}></div>
          <p>Have a project in mind? Let's build something amazing together!</p>
        </div>

        <div className={styles.contactContent}>
          <div className={styles.contactInfo}>
            <div className={styles.contactCard}>
              <FaEnvelope className={styles.contactIcon} />
              <div>
                <h3>Email</h3>
                <a href="mailto:mahmoudnasermhmd@gmail.com">
                  mahmoudnasermhmd@gmail.com
                </a>
              </div>
            </div>
            <div className={styles.contactCard}>
              <FaPhone className={styles.contactIcon} />
              <div>
                <h3>Phone</h3>
                <a href="tel:+96176951671">+961 76 951 671</a>
              </div>
            </div>
            <div className={styles.contactCard}>
              <FaLinkedin className={styles.contactIcon} />
              <div>
                <h3>LinkedIn</h3>
                <a
                  href="https://www.linkedin.com/in/mahmood-mohamad/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/mahmood-mohamad/
                </a>
              </div>
            </div>
            <div className={styles.contactCard}>
              <FaGithub className={styles.contactIcon} />
              <div>
                <h3>GitHub</h3>
                <a
                  href="https://github.com/Mahmood2004"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/Mahmood2004
                </a>
              </div>
            </div>
          </div>
          <form className={styles.contactForm} onSubmit={sendEmail}>
            <div className={styles.formGroup}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
              <FaArrowRight style={{ marginLeft: "8px" }} />
            </button>

            {success && (
              <p style={{ color: "#52f973ff", marginTop: "1rem" }}>
                Message sent successfully ✔
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
