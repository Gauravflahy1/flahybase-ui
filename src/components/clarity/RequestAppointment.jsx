'use client'
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const leftContents = [
  {
    title: "Let us help you consult a medical professional",
    description:
      "Please fill the form below and we will connect you to a medical professional for a virtual/tele-health appointment.",
  },
  {
    description: (
      <>
        You can also call us at <span className="font-bold">+91 6284486429</span>
        <br />
        Alternatively, you can also view tele-health providers here!
      </>
    ),
  },
];


const RequestAppointment = () => {
  // Validation schema with Yup
  const validationSchema = Yup.object({
    fullName: Yup.string()
      .required("Full Name is required")
      .min(3, "Full Name must be at least 3 characters"),
    phoneNumber: Yup.string()
      .required("Phone Number is required")
      .matches(/^\+?\d{10,15}$/, "Phone Number is not valid"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email Address is required"),
    pincode: Yup.string()
      .required("Pincode is required")
      .matches(/^\d{6}$/, "Pincode must be exactly 6 digits"),
    briefNote: Yup.string()
      .max(500, "Brief Note cannot exceed 500 characters"),
  });
  const formik = useFormik({
    initialValues: {
      fullName: "",
      phoneNumber: "",
      email: "",
      pincode: "",
      briefNote: "",
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      alert(JSON.stringify(values, null, 2));
      resetForm();
    },
  });

  return (
    <div className="bg-[#E4F7F6] lg:py-[60px] py-[24px]">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 lg:gap-[50px] sm:gap-[30px] gap-[24px] items-center">
        {/* Left Content */}
        <div>
          {leftContents.map((item, index) => (
            <div key={index} className="mb-4">
              {item.title && (
                <h2 className="text-[26px] md:text-[30px] font-bold md:leading-[38px] leading-[30px] mb-2 md:text-left text-center md:px-0 px-[50px]">
                  {item.title}
                </h2>
              )}
              <p className="md:text-lg text-base font-normal text-black md:leading-[155%] leading-5 md:text-left text-center">
                {item.description}
              </p>
            </div>
          ))}
          <div className="md:text-left  text-center">
            <button className="md:mt-4 px-[36px] py-2 border-2 bg-white border-[#2BAEA6] font-semibold rounded-[8px] md:text-lg text-[#289E97] hover:bg-[#f1f1f1] transition">
              Learn more
            </button>
          </div>
        </div>

        {/* Right Form */}
        <div className="rounded-2xl md:py-[32px] py-[24px] lg:px-[45px] sm:px-[30px]  px-5 bg-[linear-gradient(138.2deg,rgba(255,246,202,0.7)_3.43%,rgba(238,232,189,0.7)_48.88%,rgba(97,188,183,0.56)_88.89%),linear-gradient(0deg,rgba(255,255,255,0.4),rgba(255,255,255,0.4))] shadow-[2px_2px_4px_0px_#00000026]">
          <h3 className="text-center md:text-[24px] font-semibold mb-6">
            Request Appointment
          </h3>
          <form onSubmit={formik.handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-4 gap-2">
              <div className="md:col-span-2">
                <input
                  name="fullName"
                  type="text"
                  placeholder="Full Name"
                  className={`py-[14px] md:px-[23px] px-4 border rounded-[5px]  md:h-[50px] h-[40px] w-full ${formik.touched.fullName && formik.errors.fullName
                      ? "border-red-500"
                      : "border-[#80808080]"
                    }`}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.fullName}
                />
                {formik.touched.fullName && formik.errors.fullName && (
                  <p className="text-red-500 text-sm md:col-span-2">{formik.errors.fullName}</p>
                )}
              </div>
              <div>
                <input
                  name="phoneNumber"
                  type="text"
                  placeholder="Phone Number"
                  className={`py-[14px] md:px-[23px] px-4 border rounded-[5px] md:h-[50px] h-[40px] w-full ${formik.touched.phoneNumber && formik.errors.phoneNumber
                      ? "border-red-500"
                      : "border-[#80808080]"
                    }`}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.phoneNumber}
                />
                {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                  <p className="text-red-500 text-sm">{formik.errors.phoneNumber}</p>
                )}
              </div>
              <div>
                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  className={`py-[14px] md:px-[23px] px-4 border rounded-[5px] md:h-[50px] h-[40px] w-full ${formik.touched.email && formik.errors.email
                      ? "border-red-500"
                      : "border-[#80808080]"
                    }`}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                />
                {formik.touched.email && formik.errors.email && (
                  <p className="text-red-500 text-sm">{formik.errors.email}</p>
                )}
              </div>
              <div>
                <input
                  name="pincode"
                  type="text"
                  placeholder="Pincode"
                  className={`py-[14px] md:px-[23px] px-4 border rounded-[5px] md:h-[50px] h-[40px] w-full ${formik.touched.pincode && formik.errors.pincode
                      ? "border-red-500"
                      : "border-[#80808080]"
                    }`}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.pincode}
                />
                {formik.touched.pincode && formik.errors.pincode && (
                  <p className="text-red-500 text-sm">{formik.errors.pincode}</p>
                )}
              </div>
              <div>
                <textarea
                  name="briefNote"
                  placeholder="Brief Note"
                  className={`py-[14px] md:px-[23px] px-4 border rounded-[5px] md:h-[50px] h-[40px] overflow-hidden w-full ${formik.touched.briefNote && formik.errors.briefNote
                      ? "border-red-500"
                      : "border-[#80808080]"
                    }`}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.briefNote}
                ></textarea>
                {formik.touched.briefNote && formik.errors.briefNote && (
                  <p className="text-red-500 text-sm md:col-span-2">{formik.errors.briefNote}</p>
                )}
              </div>
            </div>
            <div className="md:mt-[30px] mt-4 text-center">
              <button
                type="submit"
                className="text-lg font-semibold bg-[#2BAEA6] text-white py-2 rounded-[8px] hover:bg-teal-700 transition md:w-[289px] w-full"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RequestAppointment;
