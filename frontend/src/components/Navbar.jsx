import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken, userData } = useContext(AppContext);
  const [showMenu, setShowMenu] = useState(false);

  const logout = () => {
    setToken(false);
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      {/* ================= NAVBAR CONTAINER ================= */}
      <div className="sticky top-0 z-[99] bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between text-sm py-3 px-4 md:px-8 lg:px-12 max-w-7xl mx-auto">

          {/* ================= LOGO ================= */}
          <div
            onClick={() => navigate("/")}
            className="flex items-center cursor-pointer group py-1"
          >
            <img
              src={assets.logo}
              alt="HamroDoctor"
              className="w-36 sm:w-44 md:w-[200px] h-auto object-contain transform group-hover:scale-[1.02] transition-transform duration-200"
            />
          </div>

          {/* ================= DESKTOP NAVIGATION ================= */}
          <ul className="hidden md:flex items-center gap-8 font-medium text-gray-600">
            <NavLink to="/">
              {({ isActive }) => (
                <div className="relative flex flex-col items-center py-2 cursor-pointer group">
                  <span className={`transition-colors duration-200 ${isActive ? "text-primary font-semibold" : "hover:text-gray-900"}`}>
                    HOME
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 w-full h-[2.5px] bg-primary rounded-full" />
                  )}
                </div>
              )}
            </NavLink>

            <NavLink to="/doctors">
              {({ isActive }) => (
                <div className="relative flex flex-col items-center py-2 cursor-pointer group">
                  <span className={`transition-colors duration-200 ${isActive ? "text-primary font-semibold" : "hover:text-gray-900"}`}>
                    ALL DOCTORS
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 w-full h-[2.5px] bg-primary rounded-full" />
                  )}
                </div>
              )}
            </NavLink>

            <NavLink to="/about">
              {({ isActive }) => (
                <div className="relative flex flex-col items-center py-2 cursor-pointer group">
                  <span className={`transition-colors duration-200 ${isActive ? "text-primary font-semibold" : "hover:text-gray-900"}`}>
                    ABOUT
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 w-full h-[2.5px] bg-primary rounded-full" />
                  )}
                </div>
              )}
            </NavLink>

            <NavLink to="/contact">
              {({ isActive }) => (
                <div className="relative flex flex-col items-center py-2 cursor-pointer group">
                  <span className={`transition-colors duration-200 ${isActive ? "text-primary font-semibold" : "hover:text-gray-900"}`}>
                    CONTACT
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 w-full h-[2.5px] bg-primary rounded-full" />
                  )}
                </div>
              )}
            </NavLink>
          </ul>

          {/* ================= USER SECTION ================= */}
          <div className="flex items-center gap-4">
            {token && userData ? (
              <div className="relative group py-1">
                <div className="flex items-center gap-2.5 cursor-pointer bg-gray-50 hover:bg-gray-100 p-1 pr-3 rounded-full border border-gray-200 transition-all">
                  <img
                    src={userData.image}
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover shadow-inner"
                  />
                  <span className="text-xs font-medium text-gray-700 hidden sm:inline-block max-w-[100px] truncate">
                    {userData.name}
                  </span>
                  <img
                    src={assets.dropdown_icon}
                    alt="Dropdown"
                    className="w-2.5 transition-transform duration-300 group-hover:rotate-180 opacity-70"
                  />
                </div>

                {/* ================= PROFILE DROPDOWN ================= */}
                <div className="absolute right-0 top-full pt-1.5 hidden group-hover:block z-[9999]">
                  <div className="w-56 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 flex flex-col gap-1">
                    <div className="px-3 py-2 border-b border-gray-100 mb-1">
                      <p className="text-xs text-gray-400">Signed in as</p>
                      <p className="text-sm font-semibold text-gray-800 truncate">{userData.email || "User Account"}</p>
                    </div>
                    <button
                      onClick={() => navigate("/my-profile")}
                      className="text-left px-3 py-2 rounded-xl text-gray-600 hover:bg-blue-50 hover:text-primary font-medium transition-all"
                    >
                      My Profile
                    </button>
                    <button
                      onClick={() => navigate("/my-appointments")}
                      className="text-left px-3 py-2 rounded-xl text-gray-600 hover:bg-blue-50 hover:text-primary font-medium transition-all"
                    >
                      My Appointments
                    </button>
                    <div className="border-t border-gray-100 my-1"></div>
                    <button
                      onClick={logout}
                      className="text-left px-3 py-2 rounded-xl text-red-500 hover:bg-red-50 font-medium transition-all"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="hidden md:flex items-center bg-primary text-white px-6 py-2.5 rounded-full font-medium hover:bg-primary/90 transition-all shadow-sm"
              >
                Create account
              </button>
            )}

            {/* ================= MOBILE MENU BUTTON ================= */}
            <button 
              onClick={() => setShowMenu(true)}
              className="p-2 rounded-xl bg-gray-50 hover:bg-gray-100 md:hidden transition-colors"
            >
              <img
                src={assets.menu_icon}
                alt="Open Menu"
                className="w-6"
              />
            </button>
          </div>

        </div>
      </div>

      {/* ================= MOBILE MENU DRAWER ================= */}
      <div
        className={`
          fixed inset-0 z-[99999] bg-black/40 backdrop-blur-sm transition-opacity duration-300
          ${showMenu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
        onClick={() => setShowMenu(false)}
      >
        <div
          className={`
            absolute top-0 right-0 bottom-0 w-full sm:w-80 bg-white shadow-2xl
            transition-transform duration-300 ease-in-out
            ${showMenu ? "translate-x-0" : "translate-x-full"}
          `}
          onClick={(e) => e.stopPropagation()}
        >
          {/* ================= MOBILE HEADER ================= */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <img
              src={assets.logo}
              alt="HamroDoctor"
              className="w-[160px] h-auto object-contain"
            />

            <button
              onClick={() => setShowMenu(false)}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <img
                src={assets.cross_icon}
                alt="Close Menu"
                className="w-4"
              />
            </button>
          </div>

          {/* ================= MOBILE NAVIGATION ================= */}
          <ul className="flex flex-col gap-2 mt-6 px-6 text-base font-medium">
            <NavLink
              to="/"
              onClick={() => setShowMenu(false)}
              className={({ isActive }) =>
                `w-full text-left px-5 py-3 rounded-xl transition-all font-semibold ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "text-gray-700 hover:bg-gray-50"
                }`
              }
            >
              HOME
            </NavLink>

            <NavLink
              to="/doctors"
              onClick={() => setShowMenu(false)}
              className={({ isActive }) =>
                `w-full text-left px-5 py-3 rounded-xl transition-all font-semibold ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "text-gray-700 hover:bg-gray-50"
                }`
              }
            >
              ALL DOCTORS
            </NavLink>

            <NavLink
              to="/about"
              onClick={() => setShowMenu(false)}
              className={({ isActive }) =>
                `w-full text-left px-5 py-3 rounded-xl transition-all font-semibold ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "text-gray-700 hover:bg-gray-50"
                }`
              }
            >
              ABOUT
            </NavLink>

            <NavLink
              to="/contact"
              onClick={() => setShowMenu(false)}
              className={({ isActive }) =>
                `w-full text-left px-5 py-3 rounded-xl transition-all font-semibold ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "text-gray-700 hover:bg-gray-50"
                }`
              }
            >
              CONTACT
            </NavLink>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;