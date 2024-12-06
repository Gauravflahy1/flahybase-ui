"use client";
import "../auth.css";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import {
  gender,
  localstorageKeys,
  phoneNumberValidation,
  userTypes,
} from "@/utils/constants";
import { useRouter } from "next/navigation";
import {
  getCookieInClient,
  setCookieInClient,
} from "@/utils/functions/getCookieInClient";
import { isValidPhoneNumber } from "@/utils/functions/helperFunctions";
import {
  saveMissingFields,
  verifyContactFistTime,
  verifyNumber,
} from "@/actions/userLogin/verifyNumber";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { patientRoutes, publicRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import fetchWrapper from "@/api/fetchWrapper";
import { patientApiRoutes } from "@/api/apiRoutes";

export default function Signup() {
  // hooks
  const router = useRouter();
  const t = useTranslations();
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
  const [otp, setOtp] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState("");
  const loggedInUser = JSON.parse(getCookieInClient("user"));
  const reportId = getCookieInClient(localstorageKeys.loginUserId);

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
      setError(t("patientModule.enterPhoneNumber"));
      return false;
    }
    if (formData.phoneNumber.trim().length < phoneNumberValidation.minLength) {
      setError(
        t("patientModule.enterValidNumber", {
          number: phoneNumberValidation.minLength,
        })
      );
      return false;
    }
    if (formData?.phoneNumber && isValidPhoneNumber(formData.phoneNumber)) {
      try {
        if (!!loggedInUser?.contact) {
          await fetchWrapper(patientApiRoutes.sendOtp, {
            method: "POST",
            body: JSON.stringify({ contact: formData.phoneNumber }),
          }).then((res) => {
            if (res.errors) {
              toast.error(res.errors[0].message);
              setError(res.errors[0].message);
              return;
            }

            setOtpSentStatus(res.message);
            // setFormData({
            //   ...formData,
            //   // otp: res.otp,
            // });
            setOtp(true);
          });
          return;
        }
        await fetchWrapper(patientApiRoutes.verifyContact, {
          method: "POST",
          body: JSON.stringify({
            contact: formData.phoneNumber,
            report_id: reportId,
          }),
        }).then((res) => {
          if (res.errors) {
            toast.error(res.errors[0].message);
            setError(res.errors[0].message);
            return;
          }

          setOtpSentStatus(res.message);
          setFormData({
            ...formData,
            otp: res.otp,
          });
          setOtp(true);
        });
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
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.phoneNumber ||
      !formData.email ||
      !formData.dob ||
      !formData.gender ||
      !formData.otp
    ) {
      toast.error("All fields are required.");
      return;
    }
    if (!acceptTerms) {
      toast.error(t("patientModule.checktermAndCondition"));
      return;
    }
    try {
      setLoading(true);
      const requestedPayload = {
        first_name: formData.firstName,
        middle_name: formData.middleName,
        last_name: formData.lastName,
        email: formData.email,
        contact: formData.phoneNumber,
        user_type: userTypes.user,
        date_of_birth: formData.dob,
        gender: formData.gender,
        otp: formData.otp,
      };
      await fetchWrapper(patientApiRoutes.saveMissingFields, {
        method: "POST",
        body: JSON.stringify(requestedPayload),
      }).then((response) => {
        if (response?.errors) {
          toast.error(
            response?.errors[0]?.messages[0]?.message ||
              response?.errors[0]?.message
          );
          return;
        }
        if (response.token) {
          setCookieInClient(localstorageKeys.token, response.token);
        }
        toast.success(response.message);
        // Redirect to reset password page
        router.push(patientRoutes.setPassword);
      });
    } catch (error) {
      console.log({ error });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <p className="text-sm text-textGray mb-6 ">
        {t("patientModule.enterLoginDetails")}
      </p>
      {error && <p className="text-sm text-red-500 mb-4 ">{error}</p>}
      <form onSubmit={(e) => handleFormSubmit(e)}>
        <div className="flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4">
          <div className="w-full sm:w-1/2">
            <label
              htmlFor="firstName"
              className="block text-sm text-13 font-semibold text-lightBlack"
            >
              {t("adminAddNewPatient.form.labels.firstName")}
            </label>
            <input
              id="firstName"
              name="firstName"
              value={formData.firstName}
              type="text"
              placeholder={t("adminAddNewPatient.form.placeholders.firstName")}
              onChange={handleChange}
              className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm font-medium mt-1"
            />
          </div>

          <div className="w-full sm:w-1/2">
            <label
              htmlFor="middleName"
              className="block text-sm text-13 font-semibold text-lightBlack"
            >
              {t("adminAddNewPatient.form.labels.middleName")}
            </label>
            <input
              id="middleName"
              value={formData.middleName}
              name="middleName"
              type="text"
              placeholder={t("adminAddNewPatient.form.placeholders.middleName")}
              onChange={handleChange}
              className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm font-medium mt-1"
            />
          </div>
        </div>

        <div className="flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4">
          <div className="w-full sm:w-1/2">
            <label
              htmlFor="lastName"
              className="block text-sm text-13 font-semibold text-lightBlack"
            >
              {t("adminAddNewPatient.form.labels.lastName")}
            </label>
            <input
              id="lastName"
              name="lastName"
              value={formData.lastName}
              type="text"
              placeholder={t("adminAddNewPatient.form.placeholders.lastName")}
              onChange={handleChange}
              className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm font-medium mt-1"
            />
          </div>
          <div className="w-full sm:w-1/2">
            <label
              htmlFor="email"
              className="block text-sm text-13 font-semibold text-lightBlack"
            >
              {t("adminAddNewPatient.form.labels.email")}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder={t("adminAddNewPatient.form.placeholders.email")}
              value={formData.email}
              onChange={handleChange}
              className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm font-medium mt-1"
            />
          </div>
        </div>

        <div className="flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4">
          <div className="w-full sm:w-1/2">
            <label
              htmlFor="phone"
              className="block text-sm text-13 font-semibold text-lightBlack"
            >
              {t("adminAddNewPatient.form.labels.phone")}
            </label>
            <div className="relative">
              <input
                id="phone"
                name="phoneNumber"
                type="tel"
                placeholder={"Enter Number"}
                value={formData.phoneNumber}
                onChange={handleChange}
                className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1 font-medium pr-20"
              />
              <span
                onClick={handleVerifyNumber} // Handle verify action
                className="absolute right-1 top-1/2 transform -translate-y-1/2 px-2 py-2 mt-[2px] text-primary text-sm rounded-md focus:outline-none cursor-pointer"
              >
                {otp ? (
                  <Image
                    src="/images/verifiedIcon.svg"
                    alt="Account Settings Icon"
                    width={15}
                    height={15}
                    className="mr-2"
                  />
                ) : (
                  "Verify"
                )}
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
              className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm font-medium mt-1"
            />
          </div>
        </div>

        <div className="flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4">
          <div className="w-full sm:w-1/2">
            <label
              htmlFor="otp"
              className="block text-sm text-13 font-semibold text-lightBlack"
            >
              {t("patientModule.enterOtp")}
            </label>
            <input
              id="otp"
              disabled={otp ? false : true}
              name="otp"
              type="text"
              placeholder={t("patientModule.enterOtp")}
              value={formData.otp}
              onChange={handleChange}
              className="h-[42px] text-lightBlack border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm font-medium mt-1"
            />
          </div>
          <div className="w-full sm:w-1/2">
            <label
              htmlFor="gender"
              className="block text-sm text-13 font-semibold text-lightBlack"
            >
              {t("AdminPatients.AdminPatientsTableColumns.gender")}
            </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="h-[42px] border text-lightBlack  border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1 bg-white"
            >
              {" "}
              <option className="display-style" value={""}>
                {"Select gender"}
              </option>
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
            <a href={`${publicRoutes.terms}`} className="text-primary">
              Terms & Conditions
            </a>{" "}
            and{" "}
            <a href={publicRoutes.privacy} className="text-primary">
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
  );
}
