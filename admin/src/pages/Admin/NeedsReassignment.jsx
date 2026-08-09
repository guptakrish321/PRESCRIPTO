import React, { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";

const NeedsReassignment = () => {
  const {
    aToken,
    needsReassignmentList,
    getNeedsReassignment,
    reassignAppointment,
    doctors,
    getAllDoctors,
  } = useContext(AdminContext);
  const { slotDateFormat, currency } = useContext(AppContext);

  const [selectedDoctor, setSelectedDoctor] = useState({});

  useEffect(() => {
    if (aToken) {
      getNeedsReassignment();
      getAllDoctors();
    }
  }, [aToken]);

  const handleSelect = (appointmentId, docId) => {
    setSelectedDoctor((prev) => ({ ...prev, [appointmentId]: docId }));
  };

  const handleReassign = (appointmentId) => {
    const newDocId = selectedDoctor[appointmentId];
    if (!newDocId) return;
    reassignAppointment(appointmentId, newDocId);
  };

  return (
    <div className="w-full max-w-6xl m-5">
      <p className="mb-3 text-lg font-medium">Needs Reassignment</p>
      <p className="mb-4 text-xs text-gray-500">
        These appointments were paid online but cancelled by their original doctor. Pick a replacement doctor to reassign the booking — the new doctor will need to approve it.
      </p>

      <div className="bg-white border rounded text-sm max-h-[80vh] min-h-[40vh] overflow-y-scroll">
        <div className="hidden sm:grid grid-cols-[0.5fr_3fr_3fr_2fr_2fr_2fr] grid-flow-col py-3 px-6 border-b">
          <p>#</p>
          <p>Patient</p>
          <p>Original Doctor</p>
          <p>Date & Time</p>
          <p>Assign To</p>
          <p>Action</p>
        </div>

        {needsReassignmentList.length === 0 ? (
          <div className="py-10 text-center text-gray-400 text-sm">
            No appointments need reassignment right now.
          </div>
        ) : (
          needsReassignmentList.map((item, index) => {
            const sameSpecialityDoctors = doctors.filter(
              (d) => d.speciality === item.docData.speciality && d._id !== item.docId
            );

            return (
              <div
                className="flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_3fr_2fr_2fr_2fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50"
                key={item._id || index}
              >
                <p className="max-sm:hidden">{index + 1}</p>

                <div className="flex items-center gap-2">
                  <img className="w-8 rounded-full" src={item.userData.image} alt="" />
                  <p>{item.userData.name}</p>
                </div>

                <div className="flex items-center gap-2">
                  <img className="w-8 rounded-full bg-gray-200" src={item.docData.image} alt="" />
                  <p>{item.docData.name}</p>
                </div>

                <p>
                  {slotDateFormat(item.slotDate)}, {item.slotTime}
                </p>

                <select
                  className="border border-gray-300 rounded px-2 py-1.5 text-xs"
                  value={selectedDoctor[item._id] || ""}
                  onChange={(e) => handleSelect(item._id, e.target.value)}
                >
                  <option value="">Select doctor</option>
                  {sameSpecialityDoctors.map((doc) => (
                    <option key={doc._id} value={doc._id}>
                      {doc.name}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => handleReassign(item._id)}
                  disabled={!selectedDoctor[item._id]}
                  className="text-xs bg-primary text-white px-3 py-1.5 rounded-full whitespace-nowrap disabled:opacity-40"
                >
                  Reassign
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default NeedsReassignment;