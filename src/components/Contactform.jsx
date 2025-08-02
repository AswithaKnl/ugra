import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "", // changed from phone to mobile to match PHP backend
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState(null); // null, 'success', 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.mobile ||  // note this is mobile now
      !formData.subject ||
      !formData.message
    ) {
      setStatus("error");
      return;
    }

    try {
      const response = await fetch("http://localhost/ugra/src/api/enquiry.php", { // update URL here
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.message) {
        setStatus("success");
        setFormData({
          name: "",
          mobile: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Form submission failed:", error);
      setStatus("error");
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      className="p-6 sm:p-8 rounded-md max-w-6xl mx-auto" id="contact-form"
    >
      <h2 className="text-[40px] sm:text-[50px] font-geist font-extrabold text-center text-[#043c33] mb-6">
        Do you have questions?
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-[#ecf86e] p-6 sm:p-[40px] rounded-3xl"
        aria-label="Contact form"
      >
        {/* Inputs row */}
        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name*"
            maxLength={256}
            className="flex-1 min-w-[150px] px-4 py-3 bg-white placeholder:text-[#043c33] font-geist font-semibold rounded-md focus:outline-none focus:ring-2 focus:ring-[#043c33]"
          />
          <input
            type="tel"
            name="mobile"    // changed here too from phone to mobile
            value={formData.mobile}
            onChange={handleChange}
            placeholder="Phone*"
            maxLength={256}
            className="flex-1 min-w-[150px] px-4 py-3 bg-white placeholder:text-[#043c33] font-geist font-semibold rounded-md focus:outline-none focus:ring-2 focus:ring-[#043c33]"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email*"
            maxLength={256}
            className="flex-1 min-w-[200px] px-4 py-3 bg-white placeholder:text-[#043c33] font-geist font-semibold rounded-md focus:outline-none focus:ring-2 focus:ring-[#043c33]"
          />
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject*"
            maxLength={256}
            className="flex-1 min-w-[150px] px-4 py-3 bg-white placeholder:text-[#043c33] font-geist font-semibold rounded-md focus:outline-none focus:ring-2 focus:ring-[#043c33]"
          />
        </div>

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Message*"
          maxLength={5000}
          rows={6}
          className="w-full px-4 py-3 bg-white placeholder:text-[#043c33] font-geist font-semibold rounded-md focus:outline-none focus:ring-2 focus:ring-[#043c33]"
        />

        <div className="flex justify-center">
          <button
            type="submit"
            className="bg-[#043c33] text-white font-semibold px-6 py-3 rounded-md 
                       hover:bg-transparent hover:text-[#043c33] hover:border hover:border-[#043c33] transition w-full sm:w-auto max-w-xs"
          >
            Send message
          </button>
        </div>
      </form>

      {status === "success" && (
        <div
          className="mt-4 p-4 bg-green-100 text-green-700 rounded-md text-center"
          role="alert"
          tabIndex={-1}
        >
          Thank you! Your submission has been received!
        </div>
      )}

      {status === "error" && (
        <div
          className="mt-4 p-4 bg-red-100 text-red-700 rounded-md text-center"
          role="alert"
          tabIndex={-1}
        >
          Oops! Please fill out all required fields.
        </div>
      )}
    </motion.section>
  );
}
