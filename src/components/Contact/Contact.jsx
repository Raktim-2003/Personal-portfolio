import React, { useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

const Contact = () => {
  const form = useRef();
  const [isSent, setIsSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_icb2xur",
        "template_rfh7g46",
        form.current,
        "NIgg2iX6SSgWLgfIF"
      )
      .then(
        () => {
          setIsSent(true);
          form.current.reset();
          toast.success("✅ Message sent successfully!", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });
        },
        () => {
          toast.error("❌ Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });
        }
      );
  };

  return (
    <section
      id="contact"
      className="flex flex-col justify-center items-center py-24 px-[8vw] md:px-[6vw] lg:px-[20vw]"
    >
      <ToastContainer />

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">CONTACT</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          I'd love to hear from you — reach out for any opportunities or questions!
        </p>
      </div>

      {/* Contact Form Box */}
      <div className="w-full max-w-xl bg-[#0d081f]/60 backdrop-blur-md p-8 rounded-2xl border border-purple-800 shadow-lg shadow-purple-700/40 transition-transform duration-300 hover:scale-[1.02]">
        <motion.h3
          className="text-2xl md:text-3xl font-bold text-white text-center mb-2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          🚀 Let's Connect
        </motion.h3>

        <motion.p
          className="text-center text-gray-400 font-medium mb-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Have a question, idea, or opportunity? Don't hesitate to drop a message —
          I'm always open to meaningful conversations.
        </motion.p>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="flex flex-col space-y-5"
        >
          <input
            type="email"
            name="user_email"
            placeholder="📧 Your Email"
            required
            className="w-full p-3 rounded-lg bg-[#131025] text-white border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          />

          <input
            type="text"
            name="user_name"
            placeholder="👤 Your Name"
            required
            className="w-full p-3 rounded-lg bg-[#131025] text-white border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          />

          <input
            type="text"
            name="subject"
            placeholder="📝 Subject"
            required
            className="w-full p-3 rounded-lg bg-[#131025] text-white border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          />

          <textarea
            name="message"
            rows={5}
            placeholder="💬 Your Message"
            required
            className="w-full p-3 rounded-lg bg-[#131025] text-white border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          ></textarea>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-600 via-pink-500 to-red-400 text-white font-bold text-lg rounded-lg shadow-md hover:shadow-purple-700/50 transition-all duration-300 hover:scale-105"
          >
            ✉️ Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
