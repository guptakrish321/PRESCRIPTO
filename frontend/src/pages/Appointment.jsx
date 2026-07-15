import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors"; 

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currencySymbol } = useContext(AppContext);

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (!doctors || doctors.length === 0) return;

    const doctor = doctors.find((doc) => doc._id === docId);
    setDocInfo(doctor || null);
  }, [doctors, docId]);

  const getAvailableSlots = (doctor) => {
    if (!doctor) return;

    const today = new Date();
    const allSlots = [];

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      const endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      let startTime = new Date(currentDate);
      startTime.setHours(10, 0, 0, 0);

      if (i === 0) {
        const now = new Date();
        if (now > startTime) {
          startTime = new Date(now);

          const minutes = startTime.getMinutes();
          const remainder = minutes % 30;

          if (remainder !== 0) {
            startTime.setMinutes(minutes + (30 - remainder));
          }

          startTime.setSeconds(0);
          startTime.setMilliseconds(0);
        }
      }

      const timeSlots = [];

      while (startTime < endTime) {
        timeSlots.push({
          datetime: new Date(startTime),
          time: startTime.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        });

        startTime.setMinutes(startTime.getMinutes() + 30);
      }

      allSlots.push(timeSlots);
    }

    setDocSlots(allSlots);
    setSlotIndex(0);
    setSlotTime("");
  };

  useEffect(() => {
    if (docInfo) {
      getAvailableSlots(docInfo);
    }
  }, [docInfo]);

  const selectedSlots = docSlots?.[slotIndex] || [];

  return (
    docInfo && (
      <div>
        {/* Doctor Details */}
        <div className="flex flex-col sm:flex-row gap-4">
          <img
            className="bg-primary w-full sm:max-w-72 rounded-lg"
            src={docInfo.image}
            alt={docInfo.name}
          />

          <div className="flex-1 border border-gray-300 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0">
            <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
              {docInfo.name}
              <img className="w-5" src={assets.verified_icon} alt="" />
            </p>

            <div className="flex items-center gap-2 text-sm mt-2 text-gray-600">
              <p>
                {docInfo.degree} - {docInfo.speciality}
              </p>
              <button className="px-2 py-1 border rounded-full text-xs">
                {docInfo.experience}
              </button>
            </div>

            <div className="mt-4">
              <p className="flex items-center gap-1 font-medium text-gray-700">
                About
                <img src={assets.info_icon} alt="" />
              </p>
              <p className="text-sm text-gray-500 mt-2">{docInfo.about}</p>
            </div>

            <p className="text-gray-700 font-medium mt-4">
              Appointment Fee:{" "}
              <span className="text-gray-900">
                {currencySymbol}
                {docInfo.fees}
              </span>
            </p>
          </div>
        </div>

        {/* Slots */}
        <div className="sm:ml-72 sm:pl-4 mt-8">
          <p className="text-lg font-medium text-gray-700">Booking Slots</p>

          {/* Days */}
          <div className="flex gap-3 mt-5 overflow-x-auto">
            {docSlots.map((daySlots, index) => (
              <div
                key={index}
                onClick={() => {
                  setSlotIndex(index);
                  setSlotTime("");
                }}
                className={`text-center min-w-16 py-5 rounded-full cursor-pointer transition ${
                  slotIndex === index
                    ? "bg-primary text-white scale-105"
                    : "border border-gray-300 hover:bg-gray-100"
                }`}
              >
                <p>
                  {daySlots?.[0] &&
                    daysOfWeek[daySlots[0].datetime.getDay()]}
                </p>
                <p>{daySlots?.[0]?.datetime.getDate()}</p>
              </div>
            ))}
          </div>

          {/* Time Slots */}
          <div className="flex gap-3 mt-5 overflow-x-auto">
            {selectedSlots?.map((slot, index) => (
              <p
                key={index}
                onClick={() => setSlotTime(slot.time)}
                className={`px-5 py-2 rounded-full text-sm cursor-pointer flex-shrink-0 transition ${
                  slot.time === slotTime
                    ? "bg-primary text-white scale-105"
                    : "border border-gray-300 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {slot.time}
              </p>
            ))}
          </div>

          {/* Book Button */}
          <button
            onClick={() => {
              if (!slotTime) {
                alert("Please select a time slot.");
                return;
              }
              setShowConfirm(true);
            }}
            className="bg-primary text-white px-10 py-3 rounded-full mt-6 hover:opacity-90 transition"
          >
            Book Appointment
          </button>
        </div>

        {/* Related Doctors ✅ ADDED HERE */}
        <div className="mt-10">
          <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
        </div>

        {/* Confirmation Modal */}
        {showConfirm && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-white w-[90%] max-w-md rounded-2xl shadow-2xl p-6">
              <div className="text-center">
                <div className="text-4xl mb-2">🎉</div>
                <h2 className="text-xl font-semibold text-gray-800">
                  Appointment Confirmed
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Your booking has been successfully scheduled
                </p>
              </div>

              <div className="mt-6 space-y-3 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>👨‍⚕ Doctor</span>
                  <span className="font-medium">{docInfo.name}</span>
                </div>

                <div className="flex justify-between">
                  <span>📅 Date</span>
                  <span className="font-medium">
                    {selectedSlots?.[0]?.datetime?.toDateString()}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>🕙 Time</span>
                  <span className="font-medium">{slotTime}</span>
                </div>

                <div className="flex justify-between">
                  <span>💰 Fee</span>
                  <span className="font-medium text-primary">
                    {currencySymbol}
                    {docInfo.fees}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setShowConfirm(false)}
                className="mt-6 w-full bg-primary text-white py-2 rounded-xl hover:opacity-90 transition"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    )
  );
};

export default Appointment;