import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { countryList, timeSlots } from "@/utils/contries";
import fetchWrapper from "@/api/fetchWrapper";
import { FlahyClarityRoutes } from "@/api/apiRoutes";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { isValidNumber } from "@/utils/regex";
import { paymentSlugs } from "@/utils/constants";

const ClarityRequestModal = ({ onClose }) => {
  const [isLoading, setIsLoading] = useState(false);
  const matchedProduct = Object.values(paymentSlugs).find(entry =>
    window.location.pathname.includes(entry.slug)
  );

    const formik = useFormik({
        initialValues: {
            name: "",
            country: "",
            contact: "",
            preferred_time: "",
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Name is required"),
            country: Yup.string().required("Country is required"),
            contact: Yup.string()
                .required("Phone number is required")
                .matches(/^[+\d]?(?:[\d-.\s()]*)$/, "Invalid contact number"),
            preferred_time: Yup.string().required("Preferred time is required"),
        }),
        onSubmit: (values) => {
            handleRequestCallback(values);
        },
    });

    const handleRequestCallback = async (values) => {
        setIsLoading(true);
        try {
            const payload = {
                ...values,
                product_name: matchedProduct?.name ?? "Flahy",
            }
            const data = await fetchWrapper(FlahyClarityRoutes.requestCallback, {
                method: "POST",
                body: JSON.stringify(payload),
            });

            if (data.status >= 400) {
                toast.error(data.message);
                return;
            }
            toast(data.message || "Request sent successfully!");
            onClose();
        } catch (error) {
            toast.error(error || `${responseT("error.catchError")}`);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-[linear-gradient(134.94deg,rgba(255,246,202,0.7)_7.73%,rgba(238,232,189,0.7)_46.77%,rgba(97,188,183,0.56)_81.13%),linear-gradient(0deg,rgba(255,255,255,0.8),rgba(255,255,255,0.8))] w-[90%] max-w-md rounded-2xl shadow-xl lg:py-[36px] lg:px-[43px] p-5 relative">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
                >
                    ✕
                </button>

                {/* Title */}
                <h2 className="lg:text-[32px] text-xl font-bold text-center mb-[32px]">
                    Request a Callback
                </h2>

                {/* Form */}
                <form onSubmit={formik.handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                        <label htmlFor="country" className="text-black font-normal text-5 leading-[27px] mb-2 block">
                            Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="John Doe"
                            className={`w-full px-4 py-2 border rounded-[5px] h-[47px] outline-none focus:ring-2 focus:ring-teal-500 ${formik.touched.name && formik.errors.name
                                ? "border-red-500"
                                : "border-[#80808080]"
                                }`}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.name}
                        />
                        {formik.touched.name && formik.errors.name && (
                            <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
                        )}
                    </div>

                    {/* Country (Select) */}
                    <div className="text-left">
                        <label htmlFor="country" className="text-black font-normal text-5 leading-[27px] mb-2 block">
                            Country
                        </label>
                        <select
                            name="country"
                            value={formik.values.country}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={`w-full bg-white text-black border px-3 py-2 rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none ${formik.touched.country && formik.errors.country
                                ? "border-red-500"
                                : "border-[#80808080]"
                                }`}
                        >
                            <option value="" disabled>
                                Select your country
                            </option>
                            {countryList.map((country) => (
                                <option key={`country-${country.name}`} value={country.name}>
                                    {country.name}
                                </option>
                            ))}
                        </select>
                        {formik.touched.country && formik.errors.country && (
                            <p className="text-red-500 text-sm mt-1">{formik.errors.country}</p>
                        )}
                    </div>

                    {/* Phone */}
                    <div>
                        <label htmlFor="country" className="text-black font-normal text-5 leading-[27px] mb-2 block">
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            name="contact"
                            placeholder="9876543210"
                            className={`w-full px-4 py-2 border rounded-[5px] h-[47px] outline-none focus:ring-2 focus:ring-teal-500 ${formik.touched.contact && formik.errors.contact
                                ? "border-red-500"
                                : "border-[#80808080]"
                                }`}
                                onInput={(e) => {
                                    e.target.value = e.target.value
                                      .replace(isValidNumber, "")
                                      .slice(0, 10);
                                  }}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.contact}
                        />
                        {formik.touched.contact && formik.errors.contact && (
                            <p className="text-red-500 text-sm mt-1">{formik.errors.contact}</p>
                        )}
                    </div>

                    {/* Preferred Time */}
                    <div className="text-left">
                        <label htmlFor="preferred_time" className="text-black font-normal text-5 leading-[27px] mb-2 block">
                            Preferred Time
                        </label>
                        <select
                            name="preferred_time"
                            value={formik.values.preferred_time}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={`w-full bg-white text-black border px-3 py-2 rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none ${formik.touched.preferred_time && formik.errors.preferred_time ? "border-red-500" : "border-[#80808080]"
                                }`}
                        >
                            <option value="" disabled>Select a preferred time slot</option>
                            {timeSlots.map((slot, index) => (
                                <option key={`slot-${index}`} value={slot}>
                                    {slot}
                                </option>
                            ))}
                        </select>
                        {formik.touched.preferred_time && formik.errors.preferred_time && (
                            <p className="text-red-500 text-sm mt-1">{formik.errors.preferred_time}</p>
                        )}
                    </div>


                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full px-4 py-2 text-white font-semibold leading-none bg-[#2BAEA6] rounded-[5px] focus:ring-2 focus:ring-teal-500 outline-none h-[45px]"
                    >
                         {isLoading ? <CircularProgressLoader /> : "Request a Callback"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ClarityRequestModal;
