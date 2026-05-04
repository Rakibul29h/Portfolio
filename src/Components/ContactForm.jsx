"use client";
import { Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import React, { useRef, useState } from "react";
import { toast } from "react-toastify";


const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const ContactForm = () => {
  const formRef = useRef();

  const [formData1, setFormData1] = useState({
    name: "",
    email: "",
    message: "",
  });


  const handleSubmit = async (e) => {
    e.preventDefault();


    try {
       await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      {
        name: formRef.current.name.value,
        email: formRef.current.email.value,
        message: formRef.current.message.value,
        time: new Date().toLocaleString()
      },
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    );

       toast.success("Your message has been sent successfully. We’ll get back to you soon.");

      // reset form
      formRef.current.reset();
    } catch (e) {
       toast.error("Something went wrong!");
    }
  };



  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">
            Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">
          Message
        </label>
        <textarea
          name="message"
          rows="4"
          placeholder="How can I help you?"
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4"
        />
      </div>

      <button
        type="submit"
        className="px-10 py-4 bg-indigo-600 rounded-full font-bold"
      >
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
