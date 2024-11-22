"use client";
import "../auth.css";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { gender } from "@/utils/constants";
import { useRouter } from "next/navigation";
import {
  getCookieInClient,
  setCookieInClient,
} from "@/utils/functions/getCookieInClient";
import { isValidPhoneNumber } from "@/utils/functions/helperFunctions";
import {
  saveMissingFields,
  verifyNumber,
} from "@/actions/userLogin/verifyNumber";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";

export default function Signup() {
  // hooks
  const router = useRouter();
  //Local states
  const [loading, setLoading] = useState();
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    dob: "",
    otp: "",
    gender: "",
  });
  const [error, setError] = useState("");
  const [otpSentStatus, setOtpSentStatus] = useState("");
  const [otp, setOtp] = useState("");
  const [acceptTerms, setAcceptTerms] = useState("");
  const loggedInUser = JSON.parse(getCookieInClient("user"));

  // useEffect

  useEffect(() => {
    if (loggedInUser && Object.keys(loggedInUser).length) {
      setFormData({
        firstName: loggedInUser.first_name,
        middleName: loggedInUser.middle_name,
        lastName: loggedInUser.last_name,
        email: loggedInUser.email,
        phoneNumber: loggedInUser.contact,
        dob: loggedInUser.date_of_birth,
        gender: loggedInUser.gender,
      });
    }
  }, []);

  // function for send otp and verify number
  const handleVerifyNumber = async () => {
    if (!formData.phoneNumber) {
      setError("Please enter phone number.");
      return false;
    }
    if (formData.phoneNumber.trim().length < 10) {
      setError("Please enter Valid Number. It must be at least 10 digits");
      return false;
    }
    if (formData?.phoneNumber && isValidPhoneNumber(formData.phoneNumber)) {
      try {
        const sendOtpRequest = await verifyNumber(formData.phoneNumber).then(
          (res) => {
            if (res.errors) {
              setError(res.errors[0].message);
              return;
            }

            setOtpSentStatus(res.message);
            setFormData({
              ...formData,
              otp: res.otp,
            });
            setOtp(res.otp);
          }
        );
      } catch (err) {
        console.log({ err });
      }
    }
  };

  // function for handling change of every form input
  const handleChange = (event) => {
    setError("");
    const { name, value } = event.target;
    if (name == "phoneNumber" && otpSentStatus) {
      setOtpSentStatus("");
    }
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleChangeTerms = () => {
    setAcceptTerms((prev) => !prev);
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    // API Call to save user details
    if (!acceptTerms) {
      toast.error("Please check terms and condition to proceed.");
      return;
    }
    try {
      setLoading(true);
      const saveUserDetailsrequest = await saveMissingFields(formData).then(
        (response) => {
          if (response?.errors) {
            toast.error(response?.errors[0]?.messages[0]?.message);
            return;
          }
          toast.success(response.message);
          // Redirect to reset password page
          router.push("/en/auth/set-password");
        }
      );
    } catch (error) {
      console.log({ error });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex min-h-screen h-auto items-center justify-center bg-[url("/images/auth-bg.svg")] bg-cover bg-center bg-no-repeat py-3'>
      {/* Content Area */}
      <div className="rounded-xl px-8 py-10 w-[calc(100%-30px)] max-w-[582px] text-center bg-white/30 backdrop-blur-md bg-opacity-20">
        <div className="text-center mb-6">
          <Image
            width={345}
            height={47}
            src="/images/flahybase-logo.svg"
            alt="Logo"
            className="m-auto"
          />
        </div>
        <h2 className="text-2xl font-semibold display-style">Welcome to</h2>
        <h2 className="text-2xl font-semibold mb-3 display-style">
          the Patient Dashboard
        </h2>
        <p className="text-sm text-gray-500 mb-6 ">
          Please enter your login details to access the patient panel.
        </p>
        {error && <p className="text-sm text-red-500 mb-4 ">{error}</p>}
        <form onSubmit={(e) => handleFormSubmit(e)}>
          <div className="flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4">
            <div className="w-full sm:w-1/2">
              <label
                htmlFor="firstName"
                className="block text-sm text-13 font-semibold text-lightBlack"
              >
                First Name
              </label>
              <input
                id="firstName"
                name="firstName"
                value={formData.firstName}
                type="text"
                placeholder="Enter First Name"
                onChange={handleChange}
                className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1"
              />
            </div>

            <div className="w-full sm:w-1/2">
              <label
                htmlFor="middleName"
                className="block text-sm text-13 font-semibold text-lightBlack"
              >
                Middle Name
              </label>
              <input
                id="middleName"
                value={formData.middleName}
                name="middleName"
                type="text"
                placeholder="Enter Middle Name"
                onChange={handleChange}
                className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1"
              />
            </div>
          </div>

          <div className="flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4">
            <div className="w-full sm:w-1/2">
              <label
                htmlFor="lastName"
                className="block text-sm text-13 font-semibold text-lightBlack"
              >
                Last Name
              </label>
              <input
                id="lastName"
                name="lastName"
                value={formData.lastName}
                type="text"
                placeholder="Enter Last Name"
                onChange={handleChange}
                className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1"
              />
            </div>
            <div className="w-full sm:w-1/2">
              <label
                htmlFor="email"
                className="block text-sm text-13 font-semibold text-lightBlack"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1"
              />
            </div>
          </div>

          <div className="flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4">
            <div className="w-full sm:w-1/2">
              <label
                htmlFor="phone"
                className="block text-sm text-13 font-semibold text-lightBlack"
              >
                Phone Number
              </label>
              <div className="relative">
                <input
                  id="phone"
                  name="phoneNumber"
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1 pr-20"
                />
                <span
                  onClick={handleVerifyNumber} // Handle verify action
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 px-2 py-2 mt-1 text-blue-500 text-sm rounded-md focus:outline-none cursor-pointer"
                >
                  {otp ? "Verified" : "Verify"}
                </span>
              </div>
              {otpSentStatus && (
                <span className="text-sm text-green-500 mb-4 ">
                  {otpSentStatus}
                </span>
              )}
            </div>
            <div className="w-full sm:w-1/2">
              <label
                htmlFor="dob"
                className="block text-sm text-13 font-semibold text-lightBlack"
              >
                DOB
              </label>
              <input
                id="dob"
                name="dob"
                type="date"
                placeholder="DOB"
                value={formData.dob}
                onChange={handleChange}
                className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1"
              />
            </div>
          </div>

          <div className="flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4">
            <div className="w-full sm:w-1/2">
              <label
                htmlFor="otp"
                className="block text-sm text-13 font-semibold text-lightBlack"
              >
                Enter OTP
              </label>
              <input
                id="otp"
                disabled={otp ? false : true}
                name="otp"
                type="text"
                placeholder="Enter OTP"
                value={formData.otp}
                onChange={handleChange}
                className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1"
              />
            </div>
            <div className="w-full sm:w-1/2">
              <label
                htmlFor="gender"
                className="block text-sm text-13 font-semibold text-lightBlack"
              >
                Gender
              </label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="h-[42px] border text-lightBlack  border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1 bg-white"
              >
                {gender.map((item) => {
                  return (
                    <option
                      className="display-style"
                      key={item}
                      value={item.value}
                    >
                      {item.label}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <div className="flex gap-1 text-left mb-6">
            <input
              type="checkbox"
              id="terms"
              name={"acceptTerms"}
              className="scale-150 mr-3"
              checked={acceptTerms}
              onChange={handleChangeTerms}
            />
            <label htmlFor="terms" className="text-sm text-[#818995]">
              I accept all the{" "}
              <a href="#" className="text-primary">
                Terms & Conditions
              </a>{" "}
              and{" "}
              <a href="#" className="text-primary">
                Privacy Policy
              </a>
              .
            </label>
          </div>

          <PrimaryButton type={"submit"}>
            {loading ? <CircularProgressLoader /> : "Continue Profile"}
          </PrimaryButton>
        </form>{" "}
      </div>
    </div>
  );
}
