import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { AdminContext } from "../context/AdminContext";
import { useNavigate } from "react-router-dom";
import { DoctorContext } from "../context/DoctorContext";
const Navbar = () => {
  const { aToken,setAToken } = useContext(AdminContext);
 const { dToken, setDToken } = useContext(DoctorContext);
 const navigate = useNavigate();

  const logout = () => {
    navigate("/");
    aToken && setAToken("");
    aToken && localStorage.removeItem("aToken");
    
    dToken && setDToken("");
    dToken && localStorage.removeItem("dToken");
  };

  return (
    <div className="flex items-center justify-between px-6 sm:px-10 py-4 border-b bg-white shadow-sm">
      {/* Left Side */}
      <div className="flex items-center gap-3">
        <img
          className="w-36 sm:w-40 cursor-pointer"
          src={assets.admin_logo}
          alt="Admin Logo"
        />

        <p className="border border-primary text-primary px-3 py-1 rounded-full text-sm font-medium">
          {aToken ? "Admin" : "Doctor"}
        </p>
      </div>

      {/* Right Side */}
      <button
      onClick={logout}
        className="bg-primary hover:bg-indigo-700 transition-all duration-300 text-white text-sm font-medium px-6 py-2 rounded-full shadow-md hover:shadow-lg active:scale-95"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;