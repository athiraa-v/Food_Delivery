import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  // Validation function
  const validate = () => {
    let err = {};

    if (!formData.name.trim()) {
      err.name = "Name is required";
    } else if (formData.name.trim().length < 3) {
      err.name = "Name must be at least 3 characters";
    }

    if (!formData.email.trim()) {
      err.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      err.email = "Enter a valid email";
    }

    if (!formData.message.trim()) {
      err.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      err.message = "Message must be at least 10 characters";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Message Sent Successfully!");
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <div className="pt-24 pb-20 px-4 flex justify-center">
      <div className="w-full max-w-lg bg-white p-6 md:p-8 shadow-xl rounded-xl">

        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
          Contact Us
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* NAME */}
          <div>
            <label className="font-medium block">Name</label>
            <input
              type="text"
              className="w-full p-3 border rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* EMAIL */}
          <div>
            <label className="font-medium block">Email</label>
            <input
              type="email"
              className="w-full p-3 border rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* MESSAGE */}
          <div>
            <label className="font-medium block">Message</label>
            <textarea
              rows="4"
              className="w-full p-3 border rounded-lg mt-1 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Write your message…"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
            )}
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg mt-2 hover:bg-blue-700 transition font-semibold"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
