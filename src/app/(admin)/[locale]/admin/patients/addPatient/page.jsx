"use client";

import { useRouter } from "next/navigation";
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
const addPatientValidatinSchema= Yup.object({
  first_name: Yup.string().required("First name is required"),
  last_name: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email address").required("Email is required"),
  contact: Yup.string()
    .matches(/^\d{10}$/, "Phone number must be 10 digits")
    .required("Phone number is required"),
  // customerId: Yup.string().required("Customer/Flahy ID is required"),
  date_of_birth: Yup.date().required("Date of birth is required"),
  gender: Yup.string().required("Gender is required"),
})
const AddNewPatient = () => {
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      first_name: "",
      middle_name: "",
      last_name: "",
      email: "",
      contact: "",
      customerId: "",
      date_of_birth: "",
      gender: "",
    },
    validationSchema: addPatientValidatinSchema ,
    onSubmit: (values) => {
      console.log("Form Values:", values);
    },
  });

  return (
    <div className="h-screen mx-auto p-4 bg-gray-100 rounded-lg shadow-md">
      <div className="flex items-center gap-2 text-black bg-white mb-4 p-6 border rounded">
        <button
          onClick={() => router.back(-1)}
          className="bg-gray-100 px-3 py-2 border rounded disabled:opacity-50"
        >
          {"<"}
        </button>
        <div className="text-2xl font-semibold">Add New Patient</div>
      </div>
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white p-4 border rounded"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="first_name"
              className="block text-sm font-medium text-gray-700 pb-1"
            >
              First Name
            </label>
            <input
              type="text"
              id="first_name"
              {...formik.getFieldProps("first_name")}
              placeholder="Enter First Name"
              className={`mt-1 block w-full border ${
                formik.touched.first_name && formik.errors.first_name
                  ? "border-red-500"
                  : "border-gray-300"
              } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
            />
            {formik.touched.first_name && formik.errors.first_name && (
              <p className="text-red-500 text-sm">{formik.errors.first_name}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="middle_name"
              className="block text-sm font-medium text-gray-700 pb-1"
            >
              Middle Name
            </label>
            <input
              type="text"
              id="middle_name"
              {...formik.getFieldProps("middle_name")}
              placeholder="Enter Middle Name"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label
              htmlFor="last_name"
              className="block text-sm font-medium text-gray-700 pb-1"
            >
              Last Name
            </label>
            <input
              type="text"
              id="last_name"
              {...formik.getFieldProps("last_name")}
              placeholder="Enter Last Name"
              className={`mt-1 block w-full border ${
                formik.touched.last_name && formik.errors.last_name
                  ? "border-red-500"
                  : "border-gray-300"
              } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
            />
            {formik.touched.last_name && formik.errors.last_name && (
              <p className="text-red-500 text-sm">{formik.errors.last_name}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 pb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              {...formik.getFieldProps("email")}
              placeholder="Enter Email"
              className={`mt-1 block w-full border ${
                formik.touched.email && formik.errors.email
                  ? "border-red-500"
                  : "border-gray-300"
              } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm">{formik.errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact"
              className="block text-sm font-medium text-gray-700 pb-1"
            >
              Phone No.
            </label>
            <input
              type="tel"
              id="contact"
              {...formik.getFieldProps("contact")}
              placeholder="Enter Phone Number"
              className={`mt-1 block w-full border ${
                formik.touched.contact && formik.errors.contact
                  ? "border-red-500"
                  : "border-gray-300"
              } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
            />
            {formik.touched.contact && formik.errors.contact && (
              <p className="text-red-500 text-sm">{formik.errors.contact}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="customerId"
              className="block text-sm font-medium text-gray-700 pb-1"
            >
              Customer/Flahy ID
            </label>
            <input
              type="text"
              id="customerId"
              {...formik.getFieldProps("customerId")}
              placeholder="Enter Customer/Flahy ID"
              className={`mt-1 block w-full border ${
                formik.touched.customerId && formik.errors.customerId
                  ? "border-red-500"
                  : "border-gray-300"
              } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
            />
            {formik.touched.customerId && formik.errors.customerId && (
              <p className="text-red-500 text-sm">{formik.errors.customerId}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="date_of_birth"
              className="block text-sm font-medium text-gray-700 pb-1"
            >
              DOB
            </label>
            <input
              type="date"
              id="date_of_birth"
              {...formik.getFieldProps("date_of_birth")}
              className={`mt-1 block w-full border ${
                formik.touched.date_of_birth && formik.errors.date_of_birth
                  ? "border-red-500"
                  : "border-gray-300"
              } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
            />
            {formik.touched.date_of_birth && formik.errors.date_of_birth && (
              <p className="text-red-500 text-sm">{formik.errors.date_of_birth}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="gender"
              className="block text-sm font-medium text-gray-700 pb-1"
            >
              Gender
            </label>
            <select
              id="gender"
              {...formik.getFieldProps("gender")}
              className={`mt-1 block w-full border ${
                formik.touched.gender && formik.errors.gender
                  ? "border-red-500"
                  : "border-gray-300"
              } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {formik.touched.gender && formik.errors.gender && (
              <p className="text-red-500 text-sm">{formik.errors.gender}</p>
            )}
          </div>
        </div>

        <div className="mt-6 text-right">
          <button
            type="submit"
            className="px-6 py-2 bg-green-600 text-white font-semibold rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddNewPatient;
