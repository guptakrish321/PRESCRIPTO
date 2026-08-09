import React, { useState, useContext, useEffect } from "react";
import { assets } from "../assets/assets";
import { AdminContext } from '../context/AdminContext'
import axios from "axios";
import { toast } from "react-toastify";
import { DoctorContext } from "../context/DoctorContext";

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
  const [state, setState] = useState("Admin"); // 'Admin' | 'Doctor' | 'Forgot Password'
  const [forgotPasswordFor, setForgotPasswordFor] = useState('Admin'); // tracks which role triggered the reset
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setAToken, backendUrl } = useContext(AdminContext);
  const { setDToken } = useContext(DoctorContext);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // forgot password states
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (state === "Admin") {
        const { data } = await axios.post(backendUrl + "/api/admin/login", {
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("aToken", data.token);
          setAToken(data.token);
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/doctor/login", {
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("dToken", data.token);
          setDToken(data.token);
          console.log(data.token);

        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {}
  };

  const onForgotPasswordSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    const endpoint = forgotPasswordFor === 'Admin' ? '/api/admin' : '/api/doctor';
    try {
      if (!isOtpSubmitted || otpTimer === 0) {
        const { data } = await axios.post(backendUrl + endpoint + "/send-reset-otp", { email });
        if (data.success) {
          toast.success(data.message);
          setIsOtpSubmitted(true);
          setOtpTimer(2 * 60);
          setOtp('');
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + endpoint + "/reset-password", {
          email,
          otp,
          newPassword,
        });
        if (data.success) {
          toast.success(data.message);
          setState(forgotPasswordFor);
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
    setState(forgotPasswordFor);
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

  if (state === "Forgot Password") {
    return (
      <form onSubmit={onForgotPasswordSubmit} className="min-h-[80vh] flex items-center">
        <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg">
          <p className="text-2xl font-semibold m-auto">
            <span className="text-primary">{forgotPasswordFor}</span> Reset Password
          </p>
          <p className="m-auto -mt-2 text-xs text-gray-400">
            {!isOtpSubmitted ? "Enter your email to receive an OTP" : "Enter the OTP and your new password"}
          </p>

          <div className="w-full">
            <p>Email</p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-[#DADADA] rounded w-full p-2 mt-1 disabled:opacity-60"
              placeholder="Enter your email"
              disabled={isOtpSubmitted}
              required
            />
          </div>

          {isOtpSubmitted && (
            <>
              <div className="w-full">
                <div className="flex items-center justify-between">
                  <p>OTP</p>
                  <span className={`text-xs font-medium ${otpTimer <= 30 && otpTimer > 0 ? 'text-red-500' : 'text-gray-400'}`}>
                    {otpTimer > 0 ? `Expires in ${formatTime(otpTimer)}` : 'OTP expired'}
                  </span>
                </div>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="border border-[#DADADA] rounded w-full p-2 mt-1 disabled:opacity-60"
                  placeholder="6-digit code"
                  maxLength={6}
                  disabled={otpTimer === 0}
                  required
                />
              </div>

              <div className="w-full">
                <p>New Password</p>
                <div className="relative flex items-center">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="border border-[#DADADA] rounded w-full p-2 pr-12 mt-1 disabled:opacity-60"
                    placeholder="Enter new password"
                    disabled={otpTimer === 0}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 text-gray-400 hover:text-gray-600 focus:outline-none"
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
            className="bg-primary text-white w-full px-4 py-2 rounded-md text-base disabled:opacity-60"
          >
            {isLoading
              ? "Please wait..."
              : !isOtpSubmitted
              ? "Send OTP"
              : otpTimer === 0
              ? "Resend OTP"
              : "Reset Password"}
          </button>

          <p className="m-auto">
            <span
              className="text-primary underline cursor-pointer"
              onClick={resetForgotPasswordState}
            >
              Back to Login
            </span>
          </p>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg">
        <p className="text-2xl font-semibold m-auto">
          <span className="text-primary">{state}</span> Login
        </p>

        <div className="w-full">
          <p>Email</p>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-[#DADADA] rounded w-full p-2 mt-1"
            placeholder="Enter your email"
          />
        </div>

        <div className="w-full">
          <p>Password</p>
          <div className="relative flex items-center">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-[#DADADA] rounded w-full p-2 pr-12 mt-1"
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
        </div>

        <p
          className="text-primary underline cursor-pointer text-xs -mt-2"
          onClick={() => {
            setForgotPasswordFor(state);
            setState("Forgot Password");
          }}
        >
          Forgot password?
        </p>

        <button
          type="submit"
          className="bg-primary text-white w-full px-4 py-2 rounded-md text-base"
        >
          Login
        </button>

        {state === "Admin" ? (
          <p>
            Doctor Login?{" "}
            <span
              className="text-primary underline cursor-pointer"
              onClick={() => setState("Doctor")}
            >
              Click here
            </span>
          </p>
        ) : (
          <p>
            Admin Login?{" "}
            <span
              className="text-primary underline cursor-pointer"
              onClick={() => setState("Admin")}
            >
              Click here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;