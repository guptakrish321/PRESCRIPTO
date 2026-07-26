import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useSearchParams } from "react-router-dom";
import { assets } from "../assets/assets";

const MyAppointments = () => {
  const { backendUrl, token, getDoctorsData } = useContext(AppContext);

  const [appointments, setAppointments] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const months = [
    "",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // ================= FORMAT DATE =================

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split("_");

    return (
      dateArray[0] +
      " " +
      months[Number(dateArray[1])] +
      " " +
      dateArray[2]
    );
  };

  // ================= GET APPOINTMENTS =================

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + "/api/user/appointments",
        {
          headers: { token },
        }
      );

      if (data.success) {
        setAppointments([...data.appointments].reverse());
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // ================= PAYMENT STATUS =================

  useEffect(() => {
    const status = searchParams.get("status");

    if (status === "success") {
      toast.success("Payment Successful!");
      getUserAppointments();
      getDoctorsData();
      setSearchParams({});
    } else if (status === "failed") {
      toast.error("Payment Failed or Cancelled");
      setSearchParams({});
    }
  }, [searchParams]);

  // ================= CANCEL APPOINTMENT =================

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/cancel-appointment",
        { appointmentId },
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        getUserAppointments();
        getDoctorsData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // ================= ESEWA PAYMENT =================

  const appointmentEsewa = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/payment-esewa",
        { appointmentId },
        { headers: { token } }
      );

      if (data.success) {
        const { formData } = data;

        const form = document.createElement("form");

        form.method = "POST";
        form.action = formData.esewa_payment_url;

        Object.keys(formData).forEach((key) => {
          if (key !== "esewa_payment_url") {
            const hiddenField = document.createElement("input");

            hiddenField.type = "hidden";
            hiddenField.name = key;
            hiddenField.value = formData[key];

            form.appendChild(hiddenField);
          }
        });

        document.body.appendChild(form);

        form.submit();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // ================= LOAD APPOINTMENTS =================

  useEffect(() => {
    if (token) {
      getUserAppointments();
    }
  }, [token]);

  // ================= COUNTS =================

  const totalAppointments = appointments.length;

  const upcomingAppointments = appointments.filter(
    (item) => !item.cancelled && !item.isCompleted
  ).length;

  const completedAppointments = appointments.filter(
    (item) => item.isCompleted
  ).length;

  const cancelledAppointments = appointments.filter(
    (item) => item.cancelled
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 px-4 py-10 sm:px-6 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* ================= HEADER ================= */}

        <div className="mb-10">

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-600">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600"></span>
            Patient Dashboard
          </div>

          <h1 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
            My Appointments
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
            Manage your doctor appointments, payment status, schedules, and
            consultation history in one place.
          </p>

        </div>

        {/* ================= STATISTICS ================= */}

        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">

          {/* TOTAL */}

          <div className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Total
                </p>

                <p className="mt-2 text-3xl font-black text-gray-900">
                  {totalAppointments}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl transition-transform duration-300 group-hover:scale-110">
                📅
              </div>

            </div>

          </div>

          {/* UPCOMING */}

          <div className="group rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Upcoming
                </p>

                <p className="mt-2 text-3xl font-black text-indigo-600">
                  {upcomingAppointments}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-2xl transition-transform duration-300 group-hover:scale-110">
                🕒
              </div>

            </div>

          </div>

          {/* COMPLETED */}

          <div className="group rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-100">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Completed
                </p>

                <p className="mt-2 text-3xl font-black text-emerald-600">
                  {completedAppointments}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-2xl transition-transform duration-300 group-hover:scale-110">
                ✓
              </div>

            </div>

          </div>

          {/* CANCELLED */}

          <div className="group rounded-2xl border border-red-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-100">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Cancelled
                </p>

                <p className="mt-2 text-3xl font-black text-red-500">
                  {cancelledAppointments}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-2xl transition-transform duration-300 group-hover:scale-110">
                ✕
              </div>

            </div>

          </div>

        </div>

        {/* ================= APPOINTMENTS ================= */}

        <div className="mb-5 flex items-center justify-between">

          <div>
            <h2 className="text-xl font-black text-gray-900">
              Appointment History
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              View and manage your booked appointments
            </p>
          </div>

          <div className="hidden rounded-full bg-white px-4 py-2 text-xs font-semibold text-gray-500 shadow-sm sm:block">
            {appointments.length} Appointment
            {appointments.length !== 1 ? "s" : ""}
          </div>

        </div>

        {/* ================= EMPTY STATE ================= */}

        {appointments.length === 0 ? (

          <div className="rounded-3xl border border-gray-100 bg-white px-6 py-20 text-center shadow-xl shadow-gray-100">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-4xl">
              📅
            </div>

            <h3 className="mt-6 text-xl font-black text-gray-900">
              No Appointments Yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              You haven't booked any appointments yet. Find a doctor and book
              your first consultation today.
            </p>

          </div>

        ) : (

          <div className="space-y-5">

            {appointments.map((item, index) => (

              <div
                key={item._id || index}
                className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-5 shadow-lg shadow-gray-100/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-100/60 sm:p-6"
              >

                {/* TOP ACCENT */}

                <div
                  className={`absolute left-0 top-0 h-full w-1 ${
                    item.cancelled
                      ? "bg-red-500"
                      : item.isCompleted
                      ? "bg-emerald-500"
                      : item.payment
                      ? "bg-blue-500"
                      : "bg-amber-400"
                  }`}
                />

                <div className="flex flex-col gap-6 lg:flex-row">

                  {/* ================= DOCTOR ================= */}

                  <div className="flex flex-1 gap-5">

                    <div className="relative shrink-0">

                      <img
                        className="h-28 w-28 rounded-2xl bg-blue-50 object-cover shadow-md transition-transform duration-500 group-hover:scale-105 sm:h-36 sm:w-36"
                        src={item.docData.image}
                        alt={item.docData.name}
                      />

                      {/* ONLINE DOT */}

                      {!item.cancelled && !item.isCompleted && (
                        <span className="absolute bottom-2 right-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-emerald-500">
                          <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                        </span>
                      )}

                    </div>

                    {/* DOCTOR INFO */}

                    <div className="min-w-0 flex-1">

                      <div className="flex flex-wrap items-start justify-between gap-2">

                        <div>

                          <h3 className="text-lg font-black text-gray-900 transition-colors group-hover:text-blue-600">
                            {item.docData.name}
                          </h3>

                          <p className="mt-1 text-sm font-medium text-blue-600">
                            {item.docData.speciality}
                          </p>

                        </div>

                        {/* STATUS BADGE */}

                        {item.cancelled ? (

                          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                            Cancelled
                          </span>

                        ) : item.isCompleted ? (

                          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">
                            Completed
                          </span>

                        ) : (

                          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
                            Upcoming
                          </span>

                        )}

                      </div>

                      {/* ADDRESS */}

                      <div className="mt-4 flex items-start gap-2">

                        <span className="mt-0.5 text-sm">
                          📍
                        </span>

                        <div>

                          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                            Clinic Address
                          </p>

                          <p className="mt-1 text-xs leading-5 text-gray-600">
                            {item.docData.address.line1}
                            <br />
                            {item.docData.address.line2}
                          </p>

                        </div>

                      </div>

                      {/* DATE & TIME */}

                      <div className="mt-4 flex flex-wrap gap-3">

                        <div className="flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2">

                          <span className="text-sm">
                            📅
                          </span>

                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                              Date
                            </p>

                            <p className="text-xs font-bold text-gray-700">
                              {slotDateFormat(item.slotDate)}
                            </p>
                          </div>

                        </div>

                        <div className="flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2">

                          <span className="text-sm">
                            🕐
                          </span>

                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                              Time
                            </p>

                            <p className="text-xs font-bold text-gray-700">
                              {item.slotTime}
                            </p>
                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* ================= ACTIONS ================= */}

                  <div className="flex min-w-full flex-col justify-center gap-3 border-t border-gray-100 pt-5 lg:min-w-[220px] lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">

                    {/* PAID */}

                    {!item.cancelled &&
                      item.payment &&
                      !item.isCompleted && (

                        <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-600">

                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs text-white">
                            ✓
                          </span>

                          Payment Completed

                        </div>
                      )}

                    {/* ESEWA PAYMENT */}

                    {!item.cancelled &&
                      !item.payment &&
                      !item.isCompleted && (

                        <button
                          onClick={() =>
                            appointmentEsewa(item._id)
                          }
                          className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm font-bold text-gray-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700 hover:shadow-lg"
                        >

                          <span>
                            Pay with
                          </span>

                          <img
                            className="h-6 max-w-20 object-contain"
                            src={assets.esewa_logo}
                            alt="eSewa"
                          />

                        </button>
                      )}

                    {/* CANCEL */}

                    {!item.cancelled &&
                      !item.isCompleted && (

                        <button
                          onClick={() =>
                            cancelAppointment(item._id)
                          }
                          className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-bold text-red-500 transition-all duration-300 hover:-translate-y-1 hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-200"
                        >
                          Cancel Appointment
                        </button>
                      )}

                    {/* CANCELLED */}

                    {item.cancelled &&
                      !item.isCompleted && (

                        <div className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-500">
                          <span>✕</span>
                          Appointment Cancelled
                        </div>
                      )}

                    {/* COMPLETED */}

                    {item.isCompleted && (

                      <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-600">
                        <span>✓</span>
                        Consultation Completed
                      </div>
                    )}

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </div>
  );
};

export default MyAppointments;