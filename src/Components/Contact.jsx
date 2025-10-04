import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-800 px-4 py-20 relative overflow-hidden">
      {/* Glowing Circles */}
      <div className="absolute w-72 h-72 bg-purple-600 rounded-full opacity-20 blur-3xl top-[-50px] left-[-50px] animate-pulse"></div>
      <div className="absolute w-60 h-60 bg-pink-500 rounded-full opacity-20 blur-2xl bottom-[-40px] right-[-40px] animate-pulse"></div>

      {/* Floating Card */}
      <div className="bg-white bg-opacity-10 backdrop-blur-2xl shadow-2xl border border-white/20 rounded-3xl p-10 max-w-4xl w-full z-10">
        <div className="text-center text-white mb-10">
          <h2 className="text-4xl font-extrabold mb-2 tracking-wide">Let’s Talk</h2>
          <p className="text-gray-300 text-md max-w-xl mx-auto">
            We're just one message away. Whether you're curious or confused — drop in and say hello 👋
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <textarea
              rows="4"
              placeholder="Type your message..."
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl hover:scale-105 transition-transform font-semibold"
            >
              Send Message 🚀
            </button>
          </form>

          {/* Info Box */}
          <div className="text-white space-y-6">
            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-xl text-pink-400" />
              <span className="text-lg">+91 9876543210</span>
            </div>
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-xl text-purple-400" />
              <span className="text-lg">hello@nithub.in</span>
            </div>
            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-xl text-indigo-400" />
              <span className="text-lg">NIT Hamirpur, Himachal Pradesh</span>
            </div>
            <div className="mt-10 italic text-sm text-gray-300">
              💡 You write. We listen. Every message helps us build better.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
