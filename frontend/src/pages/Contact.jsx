import React, { useContext, useState } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";

const Contact = () => {
  const { backendUrl } = useContext(AppContext);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({ loading: false, success: "", error: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: "", error: "" });

    try {
      const response = await axios.post(`${backendUrl}/api/contact/send`, formData);
      if (response.data.success) {
        setStatus({
          loading: false,
          success: "🚀 Message sent! We will get back to you shortly.",
          error: "",
        });
        setFormData({ fullName: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus({
          loading: false,
          success: "",
          error: response.data.message || "Failed to send message. Please try again.",
        });
      }
    } catch (err) {
      setStatus({
        loading: false,
        success: "",
        error: err.response?.data?.message || "Failed to send message. Please try again.",
      });
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans text-gray-800">
      
      {/* Background Glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-blue-200/40 to-pink-200/40 blur-3xl pointer-events-none rounded-full -z-10" />

      <div className="max-w-7xl mx-auto space-y-16">

        {/* Header Badge & Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 tracking-wide uppercase shadow-sm">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
            We’d Love to Hear <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">From You</span> 👋
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Have questions, feedback, or need assistance? Drop us a message below or chat with us on WhatsApp!
          </p>
        </div>

        {/* Main Grid: Details + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Email Card */}
            <div className="p-6 bg-white/80 backdrop-blur-md rounded-2xl border border-gray-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center text-xl shadow-md shadow-blue-500/30">
                  ✉️
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold">Email Us Directly</h3>
                  <a href="mailto:krishgupta1556@gmail.com" className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition">
                    krishgupta1556@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Call & WhatsApp Link Card */}
            <div className="p-6 bg-white/80 backdrop-blur-md rounded-2xl border border-gray-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center text-xl shadow-md shadow-emerald-500/30">
                    📞
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold">Call / Phone</h3>
                    <p className="text-sm font-semibold text-gray-800 leading-snug">
                      +977 9818474458 <br /> +977 9843737779
                    </p>
                  </div>
                </div>

                <a
                  href="https://wa.me/9779818474458?text=Hello!%20I%20am%20contacting%20you%20from%20your%20website."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl shadow-md hover:shadow-emerald-500/20 transition-all duration-300 shrink-0"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-6 bg-white/80 backdrop-blur-md rounded-2xl border border-gray-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-rose-600 text-white rounded-xl flex items-center justify-center text-xl shadow-md shadow-rose-500/30">
                  📍
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold">Visit Us</h3>
                  <p className="text-sm font-semibold text-gray-800">
                    Budhanilkantha-10, Kapan, Kathmandu, Nepal
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="p-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl shadow-xl flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Connect on Socials</p>
                <p className="text-xs text-slate-400">Follow us for updates</p>
              </div>

              <div className="flex gap-3">
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/share/1BYGF6gSp1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-blue-600/30 hover:bg-blue-600 text-blue-300 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 border border-blue-500/30"
                  title="Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/krishgupta1556?igsh=MWN0MHlza2M3d3pvdg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-pink-600/30 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 text-pink-300 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 border border-pink-500/30"
                  title="Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/60 border border-gray-100">
              
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                Send a Message ✉️
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {status.success && (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-sm font-medium animate-fadeIn">
                    {status.success}
                  </div>
                )}
                {status.error && (
                  <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-sm font-medium animate-fadeIn">
                    {status.error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="enter your name"
                      value={formData.fullName}
                      onChange={handleChange}
                      disabled={status.loading}
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition disabled:opacity-50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="enter your gmail"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={status.loading}
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition disabled:opacity-50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={status.loading}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition disabled:opacity-50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Inquiry about..."
                      value={formData.subject}
                      onChange={handleChange}
                      disabled={status.loading}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition disabled:opacity-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Your Message *</label>
                  <textarea
                    name="message"
                    placeholder="Write your message here..."
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status.loading}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition resize-none disabled:opacity-50"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full py-3.5 px-6 rounded-xl text-white font-semibold text-sm bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:opacity-95 transition-all shadow-lg shadow-blue-500/25 active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {status.loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message 🚀"
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

        {/* Map Section */}
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-gray-100 shadow-xl shadow-slate-200/50 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Interactive Location Map</h3>
              <p className="text-xs text-gray-500">Budhanilkantha-10, Kapan, Milanchowk</p>
            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-xs font-semibold text-blue-600 hover:underline"
            >
              Open in Google Maps ↗
            </a>
          </div>

          <div className="w-full h-[360px] rounded-2xl overflow-hidden shadow-inner border border-gray-100">
            <iframe
              title="Bal Uddhar Secondary School Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3531.545832049618!2d85.3582498!3d27.7313019!2m3!1f0!f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1be14a1e9447%3A0x64bf2e74e6efed94!2sBal%20Uddhar%20Secondary%20School!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;