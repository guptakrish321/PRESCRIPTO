import React, { useContext, useEffect, useState } from "react";
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EyeOffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.94 17.94A10.94 10.94 0 0112 20c-7 0-11-8-11-8a19.7 19.7 0 015.06-6.06M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a19.86 19.86 0 01-3.22 4.44M14.12 14.12a3 3 0 11-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext);
  const navigate = useNavigate();

  const [state, setState] = useState('Sign Up'); // 'Sign Up' | 'Login' | 'Forgot Password'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // forgot password states
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0); // seconds remaining

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (state === "Sign Up") {
        const { data } = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          toast.success("Account created successfully!");
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          toast.success("Logged in successfully!");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const onForgotPasswordSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      if (!isOtpSubmitted || otpTimer === 0) {
        // Step 1: request (or re-request) OTP
        const { data } = await axios.post(backendUrl + "/api/user/send-reset-otp", { email });
        if (data.success) {
          toast.success(data.message);
          setIsOtpSubmitted(true);
          setOtpTimer(2 * 60); // 2 minutes, matches backend expiry
          setOtp('');
        } else {
          toast.error(data.message);
        }
      } else {
        // Step 2: verify OTP + set new password
        const { data } = await axios.post(backendUrl + "/api/user/reset-password", {
          email,
          otp,
          newPassword,
        });
        if (data.success) {
          toast.success(data.message);
          setState('Login');
          setIsOtpSubmitted(false);
          setOtp('');
          setNewPassword('');
          setOtpTimer(0);
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForgotPasswordState = () => {
    setState('Login');
    setIsOtpSubmitted(false);
    setOtp('');
    setNewPassword('');
    setOtpTimer(0);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token]);

  // Countdown timer for OTP expiry
  useEffect(() => {
    if (!isOtpSubmitted || otpTimer <= 0) return;

    const interval = setInterval(() => {
      setOtpTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOtpSubmitted, otpTimer]);

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 sm:px-6 py-12 transition-colors duration-200">

      {/* ================= MAIN CONTAINER ================= */}
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl shadow-2xl p-8 sm:p-10 relative overflow-hidden transition-all">

        {/* Decorative Top Glow Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-primary to-indigo-600" />

        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-50 dark:bg-slate-800 text-primary mb-4 shadow-inner">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">
            {state === "Sign Up" && "Create Account"}
            {state === "Login" && "Welcome Back"}
            {state === "Forgot Password" && "Reset Password"}
          </h2>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-1.5">
            {state === "Sign Up" && "Sign up to start booking doctor appointments"}
            {state === "Login" && "Please log in to manage your appointments"}
            {state === "Forgot Password" && !isOtpSubmitted && "Enter your email to receive a reset OTP"}
            {state === "Forgot Password" && isOtpSubmitted && "Enter the OTP and your new password"}
          </p>
        </div>

        {/* ================= FORGOT PASSWORD FORM ================= */}
        {state === "Forgot Password" ? (
          <form onSubmit={onForgotPasswordSubmit} className="flex flex-col gap-4">

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-slate-300">
                Email Address
              </label>
              <input
                className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-60"
                type="email"
                placeholder="name@example.com"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                disabled={isOtpSubmitted}
                required
              />
            </div>

            {isOtpSubmitted && (
              <>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-slate-300">
                      OTP
                    </label>
                    <span className={`text-xs font-medium ${otpTimer <= 30 && otpTimer > 0 ? 'text-red-500' : 'text-gray-400 dark:text-slate-500'}`}>
                      {otpTimer > 0 ? `Expires in ${formatTime(otpTimer)}` : 'OTP expired'}
                    </span>
                  </div>
                  <input
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-60"
                    type="text"
                    placeholder="6-digit code"
                    maxLength={6}
                    onChange={(e) => setOtp(e.target.value)}
                    value={otp}
                    disabled={otpTimer === 0}
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-slate-300">
                    New Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 pr-10 text-sm text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-60"
                      type={showNewPassword ? "text" : "password"}
                      placeholder="••••••••"
                      onChange={(e) => setNewPassword(e.target.value)}
                      value={newPassword}
                      disabled={otpTimer === 0}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 focus:outline-none"
                    >
                      {showNewPassword ? <EyeOffIcon /> : <EyeIcon />}
                    </button>
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full bg-primary hover:bg-primary/90 text-white font-medium py-3.5 rounded-xl shadow-lg shadow-primary/25 transition-all transform active:scale-[0.99] text-base disabled:opacity-60"
            >
              {isLoading
                ? "Please wait..."
                : !isOtpSubmitted
                ? "Send OTP"
                : otpTimer === 0
                ? "Resend OTP"
                : "Reset Password"}
            </button>

            <div className="text-center mt-4">
              <span
                onClick={resetForgotPasswordState}
                className="text-primary font-semibold hover:underline cursor-pointer text-sm"
              >
                Back to Login
              </span>
            </div>
          </form>
        ) : (
          /* ================= SIGN UP / LOGIN FORM ================= */
          <form onSubmit={onSubmitHandler} className="flex flex-col gap-4">

            {/* Full Name Field (Sign Up Only) */}
            {state === "Sign Up" && (
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-slate-300">
                  Full Name
                </label>
                <div className="relative flex items-center">
                  <input
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    type="text"
                    placeholder="enter your full name"
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    required
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-slate-300">
                Email Address
              </label>
              <input
                className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                type="email"
                placeholder="enter your email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
              />
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-slate-300">
                Password
              </label>
              <div className="relative flex items-center">
                <input
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 pr-10 text-sm text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 focus:outline-none"
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {/* Forgot Password Link (Login only) */}
            {state === "Login" && (
              <div className="text-right -mt-1">
                <span
                  onClick={() => setState('Forgot Password')}
                  className="text-xs text-primary font-medium hover:underline cursor-pointer"
                >
                  Forgot password?
                </span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-2 w-full bg-primary hover:bg-primary/90 text-white font-medium py-3.5 rounded-xl shadow-lg shadow-primary/25 transition-all transform active:scale-[0.99] text-base"
            >
              {state === "Sign Up" ? "Create Account" : "Sign In"}
            </button>

            {/* Toggle State Footer */}
            <div className="text-center mt-4">
              {state === "Sign Up" ? (
                <p className="text-sm text-gray-600 dark:text-slate-400">
                  Already have an account?{" "}
                  <span
                    onClick={() => setState("Login")}
                    className="text-primary font-semibold hover:underline cursor-pointer"
                  >
                    Log in
                  </span>
                </p>
              ) : (
                <p className="text-sm text-gray-600 dark:text-slate-400">
                  Don't have an account?{" "}
                  <span
                    onClick={() => setState("Sign Up")}
                    className="text-primary font-semibold hover:underline cursor-pointer"
                  >
                    Create account
                  </span>
                </p>
              )}
            </div>

          </form>
        )}

      </div>

    </div>
  );
};

export default Login;