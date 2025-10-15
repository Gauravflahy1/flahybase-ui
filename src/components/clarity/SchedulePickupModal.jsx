import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import fetchWrapper from "@/api/fetchWrapper";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { timeSlots } from "@/utils/contries";

const APPOINTMENT_ENDPOINT = "/appointment-scheduling";

const SchedulePickupModal = ({ fetchUserDetails, onClose }) => {
  const [isLoading, setIsLoading] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const formik = useFormik({
    initialValues: {
      date: "",
      time: "",
      address: "",
    },
    validationSchema: Yup.object({
      date: Yup.date()
        .required("Date is required")
        .min(today, "Past dates are not allowed"),
      time: Yup.string().required("Time is required"),
      address: Yup.string().required("Address is required"),
    }),
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values) => {
    setIsLoading(true);
    try {
      const data = await fetchWrapper(APPOINTMENT_ENDPOINT, {
        method: "POST",
        body: JSON.stringify(values),
      });

      if (data.status >= 400) {
        toast.error(data.message || "Failed to schedule appointment");
        return;
      }
      fetchUserDetails();
      toast.success(data.message || "Appointment scheduled successfully!");
      onClose();
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white w-[90%] max-w-md rounded-2xl shadow-xl p-5 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-6">
          Schedule an Appointment
        </h2>

        {/* Form */}
        <form onSubmit={formik.handleSubmit} className="space-y-5">
          {/* Day Picker */}
          <div>
            <label htmlFor="date" className="block mb-2 text-black font-medium">
              Date
            </label>
            <input
              type="date"
              name="date"
              className={`w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-teal-500 ${formik.touched.date && formik.errors.date
                  ? "border-red-500"
                  : "border-gray-300"
                }`}
              value={formik.values.date}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              min={new Date().toISOString().split("T")[0]}
            />
            {formik.touched.date && formik.errors.date && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.date}</p>
            )}
          </div>

          {/* Time Slot */}
          <div>
            <label htmlFor="time" className="block mb-2 text-black font-medium">
              Time Slot
            </label>
            <select
              name="time"
              value={formik.values.time}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-teal-500 ${formik.touched.time && formik.errors.time
                  ? "border-red-500"
                  : "border-gray-300"
                }`}
            >
              <option value="" disabled>
                Select a time slot
              </option>
              {timeSlots.map((slot, index) => (
                <option key={index} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {formik.touched.time && formik.errors.time && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.time}</p>
            )}
          </div>

          {/* Address Input */}
          <div>
            <label htmlFor="address" className="block mb-2 text-black font-medium">
              Address
            </label>
            <textarea
              name="address"
              rows="3"
              placeholder="Enter your address"
              className={`w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-teal-500 ${formik.touched.address && formik.errors.address
                  ? "border-red-500"
                  : "border-gray-300"
                }`}
              value={formik.values.address}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.address && formik.errors.address && (
              <p className="text-red-500 text-sm">
                {formik.errors.address}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-4 py-2 text-white font-semibold bg-teal-600 rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            {isLoading ? <CircularProgressLoader /> : "Schedule Pickup"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SchedulePickupModal;
