import React, { useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [token, setToken] = useState(true);

  const navLinkClass = ({ isActive }) =>
    `relative py-1 transition-all duration-300 ${
      isActive ? "text-primary font-medium" : "text-gray-700"
    }`;

  return (
    <div className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200">
      <div className="flex items-center justify-between text-sm py-4 px-4 md:px-10">

        {/* LOGO */}
        <img
          onClick={() => navigate("/")}
          className="w-44 cursor-pointer"
          src={assets.logo}
          alt="logo"
        />

        {/* DESKTOP NAV */}
        <ul className="hidden md:flex items-center gap-6 font-medium">

          <NavLink to="/" className={navLinkClass}>
            HOME
            <span className="block h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </NavLink>

          <NavLink to="/doctors" className={navLinkClass}>
            ALL DOCTORS
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            ABOUT
          </NavLink>

          <NavLink to="/contact" className={navLinkClass}>
            CONTACT
          </NavLink>

        </ul>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-4">

          {token ? (
            <div className="flex items-center gap-2 cursor-pointer group relative">

              <img className="w-8 rounded-full" src={assets.profile_pic} alt="" />
              <img className="w-2.5" src={assets.dropdown_icon} alt="" />

              {/* DROPDOWN */}
              <div className="absolute right-0 top-0 pt-14 hidden group-hover:block z-50">

                <div className="min-w-48 bg-white shadow-lg border rounded-lg flex flex-col gap-3 p-4 text-gray-700">

                  <p
                    onClick={() => navigate("/my-profile")}
                    className="hover:text-primary cursor-pointer"
                  >
                    My Profile
                  </p>

                  <p
                    onClick={() => navigate("/my-appointments")}
                    className="hover:text-primary cursor-pointer"
                  >
                    My Appointments
                  </p>

                  <p
                    onClick={() => setToken(false)}
                    className="hover:text-red-500 cursor-pointer"
                  >
                    Logout
                  </p>

                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-primary text-white px-6 py-2 rounded-full hidden md:block"
            >
              Create Account
            </button>
          )}

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="md:hidden text-2xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {showMenu && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-4 bg-white border-t">

          <NavLink to="/" onClick={() => setShowMenu(false)} className={navLinkClass}>
            HOME
          </NavLink>

          <NavLink to="/doctors" onClick={() => setShowMenu(false)} className={navLinkClass}>
            ALL DOCTORS
          </NavLink>

          <NavLink to="/about" onClick={() => setShowMenu(false)} className={navLinkClass}>
            ABOUT
          </NavLink>

          <NavLink to="/contact" onClick={() => setShowMenu(false)} className={navLinkClass}>
            CONTACT
          </NavLink>

        </div>
      )}
    </div>
  );
};

export default Navbar;