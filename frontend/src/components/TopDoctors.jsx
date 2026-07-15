import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  return (
    <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
      
      <h1 className="text-3xl font-medium">
        Top Doctors to Book
      </h1>

     <p className="text-center text-sm max-w-xl">
  Simply browse through our extensive list of trusted doctors.
</p>
      {/* Doctors Grid */}
      <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-4 pt-5 gap-y-6 px-3 sm:px-0">

        {doctors?.slice(0, 10).map((item, index) => (

          <div
            key={index}
            onClick={() => {
              navigate(`/appointment/${item._id}`);
              window.scrollTo(0, 0);
            }}
            className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
          >

            {/* Doctor Image */}
            <img
              className="bg-blue-50 w-full h-52 object-cover"
              src={item.image}
              alt={item.name}
            />

            {/* Doctor Details */}
            <div className="p-4">

              <div
                className={`flex items-center gap-2 text-sm ${
                  item.available ? "text-green-500" : "text-gray-500"
                }`}
              >

                <p
                  className={`w-2 h-2 rounded-full ${
                    item.available
                      ? "bg-green-500"
                      : "bg-gray-500"
                  }`}
                ></p>

                <p>
                  {item.available
                    ? "Available"
                    : "Not Available"}
                </p>

              </div>

              <p className="text-gray-900 text-lg font-medium mt-2">
                {item.name}
              </p>

              <p className="text-gray-600 text-sm">
                {item.speciality}
              </p>

            </div>

          </div>

        ))}

      </div>

      {/* More Button */}
      <button
        onClick={() => {
          navigate("/doctors");
          window.scrollTo(0, 0);
        }}
        className="bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10"
      >
        More
      </button>

    </div>
  );
};

export default TopDoctors;