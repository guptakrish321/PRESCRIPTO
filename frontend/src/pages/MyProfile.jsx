import React, { useContext, useMemo, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

const MyProfile = () => {
  const {
    userData,
    setUserData,
    token,
    backendUrl,
    loadUserProfileData,
  } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // -----------------------------
  // Loading State
  // -----------------------------
  if (!userData) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-sm text-slate-500">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  // -----------------------------
  // Safe Data
  // -----------------------------
  const addressLine1 = userData.address?.line1 || "";
  const addressLine2 = userData.address?.line2 || "";

  // -----------------------------
  // Profile Completion
  // -----------------------------
  const profileFields = [
    userData.name,
    userData.email,
    userData.phone,
    userData.gender,
    userData.dob,
    addressLine1,
    userData.image,
  ];

  const completedFields = profileFields.filter(Boolean).length;

  const profileCompletion = Math.round(
    (completedFields / profileFields.length) * 100
  );

  // -----------------------------
  // Update Profile
  // -----------------------------
  const updateUserProfileData = async () => {
    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", userData.name || "");
      formData.append("phone", userData.phone || "");
      formData.append("gender", userData.gender || "");
      formData.append("dob", userData.dob || "");

      formData.append(
        "address",
        JSON.stringify({
          line1: userData.address?.line1 || "",
          line2: userData.address?.line2 || "",
        })
      );

      if (image) {
        formData.append("image", image);
      }

      const { data } = await axios.post(
        backendUrl + "/api/user/update-profile",
        formData,
        {
          headers: {
            token,
          },
        }
      );

      if (data.success) {
        toast.success("Profile updated successfully!");

        await loadUserProfileData();

        setImage(null);
        setIsEdit(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
          "Unable to update profile"
      );
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // Cancel Editing
  // -----------------------------
  const cancelEdit = async () => {
    setIsEdit(false);
    setImage(null);

    await loadUserProfileData();
  };

  return (
    <div className="min-h-screen bg-[#f6f8fc] py-8 sm:py-12 px-4">

      <div className="max-w-6xl mx-auto">

        {/* ================================================= */}
        {/* PAGE HEADER */}
        {/* ================================================= */}

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">

          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-blue-600" />

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                Patient Dashboard
              </p>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              My Profile
            </h1>

            <p className="text-sm text-slate-500 mt-2">
              Manage your personal information and account preferences.
            </p>
          </div>

          {!isEdit && (
            <button
              onClick={() => setIsEdit(true)}
              className="group flex items-center justify-center gap-3 px-6 py-3 bg-slate-900 text-white rounded-xl font-medium text-sm shadow-lg shadow-slate-200 hover:bg-blue-600 transition-all duration-300"
            >
              <span className="text-lg group-hover:rotate-12 transition">
                ✎
              </span>

              Edit Profile
            </button>
          )}

        </div>


        {/* ================================================= */}
        {/* PROFILE HERO */}
        {/* ================================================= */}

        <div className="relative overflow-hidden rounded-[28px] bg-slate-900 shadow-2xl shadow-slate-200">

          {/* Background Design */}

          <div className="absolute inset-0 overflow-hidden">

            <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-blue-600/30 blur-3xl" />

            <div className="absolute -bottom-40 left-20 w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl" />

            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-blue-600/10 via-transparent to-indigo-600/20" />

          </div>


          {/* Hero Content */}

          <div className="relative p-6 sm:p-10 lg:p-12">

            <div className="flex flex-col lg:flex-row lg:items-center gap-8">


              {/* Profile Image */}

              <label
                htmlFor="profile-image"
                className={`relative flex-shrink-0 group ${
                  isEdit ? "cursor-pointer" : ""
                }`}
              >

                <div className="absolute -inset-1 rounded-[26px] bg-gradient-to-br from-blue-400 to-indigo-500 opacity-70 blur-sm" />

                <img
                  src={
                    image
                      ? URL.createObjectURL(image)
                      : userData.image
                  }
                  alt="Profile"
                  className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-[24px] object-cover border-4 border-white/20 shadow-2xl bg-slate-800"
                />

                {isEdit && (
                  <div className="absolute inset-0 rounded-[24px] bg-black/60 flex flex-col items-center justify-center text-white backdrop-blur-sm">

                    <span className="text-2xl mb-1">
                      📷
                    </span>

                    <span className="text-xs font-semibold">
                      Change Photo
                    </span>

                  </div>
                )}

                <input
                  id="profile-image"
                  type="file"
                  accept="image/*"
                  hidden
                  disabled={!isEdit}
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      setImage(e.target.files[0]);
                    }
                  }}
                />

              </label>


              {/* User Information */}

              <div className="flex-1">

                {isEdit ? (

                  <input
                    type="text"
                    value={userData.name || ""}
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    className="w-full max-w-md bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-2xl font-bold text-white placeholder-white/40 outline-none focus:border-blue-400"
                    placeholder="Enter your name"
                  />

                ) : (

                  <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    {userData.name}
                  </h2>

                )}

                <p className="text-slate-300 mt-2">
                  Patient at Prescripto Healthcare
                </p>


                {/* Verified Badge */}

                <div className="flex flex-wrap items-center gap-3 mt-5">

                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 text-xs font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Account Active
                  </span>

                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-slate-300 text-xs">
                    ✓ Verified Email
                  </span>

                </div>


                {/* Email */}

                <p className="text-sm text-slate-400 mt-5">
                  {userData.email}
                </p>

              </div>


              {/* Profile Completion */}

              <div className="lg:w-48">

                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">

                  <div className="flex justify-between items-center mb-3">

                    <span className="text-xs text-slate-400">
                      Profile Complete
                    </span>

                    <span className="text-sm font-bold text-white">
                      {profileCompletion}%
                    </span>

                  </div>

                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">

                    <div
                      className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full transition-all duration-700"
                      style={{
                        width: `${profileCompletion}%`,
                      }}
                    />

                  </div>

                  <p className="text-[11px] text-slate-500 mt-3">
                    Keep your information updated.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* ================================================= */}
        {/* QUICK INFO */}
        {/* ================================================= */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">

          {/* Phone */}

          <div className="group bg-white rounded-2xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100 transition-all duration-300">

            <div className="flex items-center gap-4">

              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-xl group-hover:scale-110 transition">
                ☎
              </div>

              <div className="min-w-0">

                <p className="text-xs text-slate-400 uppercase tracking-wider">
                  Phone
                </p>

                <p className="text-sm font-semibold text-slate-800 mt-1 truncate">
                  {userData.phone || "Not provided"}
                </p>

              </div>

            </div>

          </div>


          {/* Gender */}

          <div className="group bg-white rounded-2xl border border-slate-200 p-5 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100 transition-all duration-300">

            <div className="flex items-center gap-4">

              <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center text-xl group-hover:scale-110 transition">
                ♙
              </div>

              <div>

                <p className="text-xs text-slate-400 uppercase tracking-wider">
                  Gender
                </p>

                <p className="text-sm font-semibold text-slate-800 mt-1">
                  {userData.gender || "Not provided"}
                </p>

              </div>

            </div>

          </div>


          {/* Birthday */}

          <div className="group bg-white rounded-2xl border border-slate-200 p-5 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-100 transition-all duration-300">

            <div className="flex items-center gap-4">

              <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center text-xl group-hover:scale-110 transition">
                ◉
              </div>

              <div>

                <p className="text-xs text-slate-400 uppercase tracking-wider">
                  Birthday
                </p>

                <p className="text-sm font-semibold text-slate-800 mt-1">
                  {userData.dob || "Not provided"}
                </p>

              </div>

            </div>

          </div>

        </div>


        {/* ================================================= */}
        {/* MAIN INFORMATION */}
        {/* ================================================= */}

        <div className="grid lg:grid-cols-[2fr_1fr] gap-5 mt-5">


          {/* Personal Details */}

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">

            <div className="p-6 sm:p-8 border-b border-slate-100">

              <div className="flex items-center gap-4">

                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-xl">
                  ◈
                </div>

                <div>

                  <h2 className="font-bold text-slate-900">
                    Personal Information
                  </h2>

                  <p className="text-xs text-slate-500 mt-1">
                    Your basic personal details
                  </p>

                </div>

              </div>

            </div>


            <div className="p-6 sm:p-8">

              <div className="grid sm:grid-cols-2 gap-6">


                {/* Email */}

                <div>

                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Email Address
                  </p>

                  <p className="mt-2 text-sm font-semibold text-slate-800 break-all">
                    {userData.email}
                  </p>

                </div>


                {/* Phone */}

                <div>

                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Phone Number
                  </p>

                  {isEdit ? (

                    <input
                      type="text"
                      value={userData.phone || ""}
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      className="mt-2 w-full border-b border-slate-300 focus:border-blue-600 outline-none py-1 text-sm"
                      placeholder="Enter phone"
                    />

                  ) : (

                    <p className="mt-2 text-sm font-semibold text-slate-800">
                      {userData.phone || "Not provided"}
                    </p>

                  )}

                </div>


                {/* Gender */}

                <div>

                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Gender
                  </p>

                  {isEdit ? (

                    <select
                      value={userData.gender || ""}
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          gender: e.target.value,
                        }))
                      }
                      className="mt-2 w-full border-b border-slate-300 focus:border-blue-600 outline-none py-1 text-sm bg-white"
                    >

                      <option value="">
                        Select gender
                      </option>

                      <option value="Male">
                        Male
                      </option>

                      <option value="Female">
                        Female
                      </option>

                      <option value="Other">
                        Other
                      </option>

                    </select>

                  ) : (

                    <p className="mt-2 text-sm font-semibold text-slate-800">
                      {userData.gender || "Not provided"}
                    </p>

                  )}

                </div>


                {/* Date */}

                <div>

                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Date of Birth
                  </p>

                  {isEdit ? (

                    <input
                      type="date"
                      value={userData.dob || ""}
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          dob: e.target.value,
                        }))
                      }
                      className="mt-2 w-full border-b border-slate-300 focus:border-blue-600 outline-none py-1 text-sm"
                    />

                  ) : (

                    <p className="mt-2 text-sm font-semibold text-slate-800">
                      {userData.dob || "Not provided"}
                    </p>

                  )}

                </div>

              </div>


              {/* Address */}

              <div className="mt-8 pt-8 border-t border-slate-100">

                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Residential Address
                </p>

                {isEdit ? (

                  <div className="grid sm:grid-cols-2 gap-4 mt-3">

                    <input
                      type="text"
                      value={addressLine1}
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          address: {
                            ...(prev.address || {}),
                            line1: e.target.value,
                          },
                        }))
                      }
                      placeholder="Address line 1"
                      className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500"
                    />

                    <input
                      type="text"
                      value={addressLine2}
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          address: {
                            ...(prev.address || {}),
                            line2: e.target.value,
                          },
                        }))
                      }
                      placeholder="Address line 2"
                      className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500"
                    />

                  </div>

                ) : (

                  <div className="mt-3 flex gap-3">

                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                      ⌖
                    </div>

                    <p className="text-sm text-slate-700 leading-6">
                      {addressLine1 || "Address not provided"}

                      {addressLine2 && (
                        <>
                          <br />
                          {addressLine2}
                        </>
                      )}
                    </p>

                  </div>

                )}

              </div>

            </div>

          </div>


          {/* Right Sidebar */}

          <div className="space-y-5">


            {/* Security Card */}

            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-xl shadow-emerald-100">

              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl mb-5">
                🔒
              </div>

              <h3 className="font-bold text-lg">
                Your Privacy Matters
              </h3>

              <p className="text-sm text-emerald-100 leading-6 mt-2">
                Your personal information is securely stored and protected.
                We respect your privacy and never share your information
                without permission.
              </p>

              <div className="mt-5 pt-5 border-t border-white/10">

                <p className="text-xs text-emerald-100">
                  ✓ Secure account
                </p>

                <p className="text-xs text-emerald-100 mt-2">
                  ✓ Protected personal data
                </p>

              </div>

            </div>


            {/* Profile Completion */}

            <div className="bg-white border border-slate-200 rounded-2xl p-6">

              <p className="text-xs uppercase tracking-wider text-slate-400">
                Profile Status
              </p>

              <div className="flex items-end gap-2 mt-3">

                <span className="text-3xl font-bold text-slate-900">
                  {profileCompletion}%
                </span>

                <span className="text-xs text-slate-500 mb-1">
                  complete
                </span>

              </div>

              <div className="h-2 bg-slate-100 rounded-full mt-4 overflow-hidden">

                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-700"
                  style={{
                    width: `${profileCompletion}%`,
                  }}
                />

              </div>

              <p className="text-xs text-slate-500 mt-4">
                Complete your profile to help doctors provide better care.
              </p>

            </div>

          </div>

        </div>


        {/* ================================================= */}
        {/* EDIT ACTIONS */}
        {/* ================================================= */}

        {isEdit && (

          <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:justify-end gap-3">

            <button
              onClick={cancelEdit}
              disabled={loading}
              className="px-7 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition"
            >
              Cancel
            </button>

            <button
              onClick={updateUserProfileData}
              disabled={loading}
              className="px-8 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-100 disabled:opacity-50"
            >
              {loading ? "Saving Changes..." : "Save Changes"}
            </button>

          </div>

        )}


        {/* Footer Note */}

        <p className="text-center text-xs text-slate-400 mt-8">
          Your information is protected by Prescripto Healthcare
        </p>

      </div>

    </div>
  );
};

export default MyProfile;