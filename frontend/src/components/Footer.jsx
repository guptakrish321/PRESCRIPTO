import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscriberCount, setSubscriberCount] = useState(0);

  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

  // ==========================================
  // GET REAL SUBSCRIBER COUNT
  // ==========================================
  const fetchSubscriberCount = async () => {
    try {
      const response = await axios.get(
        `${backendUrl}/api/newsletter/count`
      );

      if (response.data.success) {
        setSubscriberCount(response.data.count);
      }
    } catch (error) {
      console.log(
        "Error fetching subscriber count:",
        error
      );
    }
  };

  // ==========================================
  // LOAD SUBSCRIBER COUNT WHEN FOOTER LOADS
  // ==========================================
  useEffect(() => {
    fetchSubscriberCount();
  }, []);

  // ==========================================
  // NEWSLETTER SUBSCRIBE
  // ==========================================
  const handleSubscribe = async (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      toast.error("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${backendUrl}/api/newsletter/subscribe`,
        {
          email: trimmedEmail,
        }
      );

      if (response.data.success) {
        toast.success(
          response.data.message ||
            "Successfully subscribed!"
        );

        // Clear input
        setEmail("");

        // Get the latest REAL count from MongoDB
        await fetchSubscriberCount();
      } else {
        toast.error(
          response.data.message ||
            "Subscription failed."
        );
      }
    } catch (error) {
      console.log(
        "Newsletter subscription error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-slate-700 bg-slate-950 text-slate-300">

      {/* ================= DECORATIVE BACKGROUND ================= */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-red-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">

        {/* ================= NEWSLETTER ================= */}

        <div className="mb-14 overflow-hidden rounded-3xl border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-6 shadow-2xl sm:p-8">

          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

            {/* Newsletter Information */}

            <div className="text-center lg:text-left">

              <span className="inline-flex items-center rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-400">
                🇳🇵  Healthcare Portal
              </span>

              <h3 className="mt-4 text-2xl font-black text-white sm:text-3xl">
                Stay Connected with{" "}
                <span className="text-red-500">
                  HamroDoctor
                </span>
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
                Subscribe to receive health tips,
                doctor availability alerts, important
                updates, and the latest healthcare
                information.
              </p>

              {/* REAL SUBSCRIBER COUNT */}

              <div className="mt-5 flex items-center justify-center gap-2 text-sm lg:justify-start">

                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />

                <span className="font-bold text-white">
                  {subscriberCount.toLocaleString()}
                </span>

                <span className="text-slate-400">
                  {subscriberCount === 1
                    ? "person is"
                    : "people are"}{" "}
                  subscribed to our newsletter
                </span>

              </div>

            </div>

            {/* Newsletter Form */}

            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-xl flex-col gap-3 sm:flex-row"
            >

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="Enter your email address"
                required
                disabled={loading}
                className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-5 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/10 disabled:cursor-not-allowed disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-red-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-red-600/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Subscribing..."
                  : "Join Newsletter"}
              </button>

            </form>

          </div>

        </div>

        {/* ================= MAIN FOOTER ================= */}

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* ================= BRAND ================= */}

          <div className="space-y-5">

            <div className="inline-flex rounded-2xl bg-white px-5 py-3 shadow-xl shadow-black/20">

              <img
                src={assets.logo}
                alt="HamroDoctor Logo"
                className="h-auto w-40 object-contain"
              />

            </div>

            <p className="max-w-sm text-sm leading-7 text-slate-400">
              HamroDoctor is a modern digital
              healthcare platform designed to make
              doctor discovery and appointment booking
              simple, fast, and accessible for everyone
              in Nepal.
            </p>

            {/* Features */}

            <div className="flex flex-wrap gap-2">

              <span className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-400">
                ⚡ Fast Booking
              </span>

              <span className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-400">
                🔒 Secure Payment
              </span>

              <span className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-400">
                🩺 Trusted Doctors
              </span>

            </div>

          </div>

          {/* ================= EXPLORE ================= */}

          <div>

            <h4 className="mb-6 border-l-2 border-red-500 pl-3 text-sm font-bold uppercase tracking-widest text-white">
              Explore Portal
            </h4>

            <ul className="space-y-4 text-sm">

              <li>
                <Link
                  to="/doctors"
                  onClick={() =>
                    window.scrollTo(0, 0)
                  }
                  className="group flex items-center gap-2 text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  <span className="text-red-500 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                  Browse Doctors
                </Link>
              </li>

              <li>
                <Link
                  to="/my-appointments"
                  onClick={() =>
                    window.scrollTo(0, 0)
                  }
                  className="group flex items-center gap-2 text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  <span className="text-red-500 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                  My Appointments
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  onClick={() =>
                    window.scrollTo(0, 0)
                  }
                  className="group flex items-center gap-2 text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  <span className="text-red-500 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                  About HamroDoctor
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  onClick={() =>
                    window.scrollTo(0, 0)
                  }
                  className="group flex items-center gap-2 text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  <span className="text-red-500 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                  Contact Support
                </Link>
              </li>

            </ul>

          </div>

          {/* ================= LEGAL & TRUST ================= */}

          <div>

            <h4 className="mb-6 border-l-2 border-blue-500 pl-3 text-sm font-bold uppercase tracking-widest text-white">
              Legal & Trust
            </h4>

            <ul className="space-y-4 text-sm">

              <li>
                <Link
                  to="/privacy-policy"
                  className="text-slate-400 transition-colors duration-300 hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/terms"
                  className="text-slate-400 transition-colors duration-300 hover:text-white"
                >
                  Terms of Service
                </Link>
              </li>

              <li>
                <span className="text-slate-400">
                  Secure eSewa Payment
                </span>
              </li>

              <li>
                <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-800/40 bg-emerald-950/40 px-3 py-2 text-xs font-semibold text-emerald-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  System Operational
                </span>
              </li>

            </ul>

          </div>

          {/* ================= CONTACT ================= */}

          <div>

            <h4 className="mb-6 border-l-2 border-emerald-500 pl-3 text-sm font-bold uppercase tracking-widest text-white">
              Direct Contact
            </h4>

            <div className="space-y-4">

              {/* WhatsApp */}

              <a
                href="https://wa.me/9779818474458"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3"
              >

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 transition-all duration-300 group-hover:border-emerald-500 group-hover:bg-emerald-950">

                  <svg
                    className="h-5 w-5 fill-emerald-500"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.031 2c-5.517 0-9.993 4.476-9.993 9.993 0 1.763.459 3.479 1.33 4.996l-1.412 5.161 5.281-1.385c1.464.798 3.121 1.22 4.794 1.22 5.517 0 9.993-4.476 9.993-9.993s-4.476-9.992-9.993-9.992zm0 18.292c-1.503 0-2.977-.404-4.264-1.168l-.305-.181-3.172.832.847-3.092-.198-.315c-.838-1.336-1.282-2.883-1.282-4.474 0-4.57 3.718-8.288 8.288-8.288s8.288 3.718 8.288 8.288-3.718 8.288-8.288 8.288zm4.542-6.205c-.249-.125-1.472-.726-1.701-.809-.228-.083-.395-.125-.561.125-.166.249-.645.809-.79 1.017-.145.208-.291.228-.54.104-.249-.125-1.052-.388-2.004-1.238-.741-.661-1.241-1.478-1.386-1.727-.145-.249-.015-.384.109-.508.112-.112.249-.291.374-.436.125-.145.166-.249.249-.415.083-.166.042-.311-.021-.436-.062-.125-.561-1.352-.769-1.85-.203-.486-.41-.42-.561-.428l-.478-.009c-.166 0-.436.062-.664.311-.228.249-.872.852-.872 2.079s.893 2.408 1.017 2.574c.125.166 1.757 2.683 4.257 3.762.595.257 1.06.41 1.423.526.598.19 1.142.163 1.572.099.48-.072 1.472-.602 1.679-1.183.208-.581.208-1.08.145-1.183-.062-.104-.228-.166-.478-.291z" />
                  </svg>

                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    WhatsApp Support
                  </p>

                  <p className="text-sm font-semibold text-slate-200 transition-colors group-hover:text-emerald-400">
                    +977 9818474458
                  </p>
                </div>

              </a>

              {/* Email */}

              <a
                href="mailto:krishgupta1556@gmail.com"
                className="group flex items-center gap-3"
              >

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 transition-all duration-300 group-hover:border-red-500 group-hover:bg-red-950">

                  <svg
                    className="h-5 w-5 fill-red-500"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>

                </div>

                <div className="min-w-0">

                  <p className="text-xs text-slate-500">
                    Direct Email
                  </p>

                  <p className="max-w-[190px] truncate text-sm font-semibold text-slate-200 transition-colors group-hover:text-red-400">
                    krishgupta1556@gmail.com
                  </p>

                </div>

              </a>

              {/* Location */}

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-lg">
                  📍
                </div>

                <div>

                  <p className="text-xs text-slate-500">
                    Our Location
                  </p>

                  <p className="text-sm font-semibold text-slate-200">
                    Kathmandu, Nepal
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ================= BOTTOM BAR ================= */}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-center text-xs text-slate-500 sm:flex-row sm:text-left">

          <p>
            © 2026{" "}
            <span className="font-bold text-red-500">
              HamroDoctor
            </span>{" "}
            — All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">

            <span>
              Made with ❤️ in Nepal 🇳🇵
            </span>

            <span className="hidden sm:block">
              •
            </span>

            <span>
              Online Healthcare Services
            </span>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;