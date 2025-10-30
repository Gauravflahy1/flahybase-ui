"use client";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { useEffect, useReducer, useState } from "react";
import InputField from "@/ui/form/InputField";
import { useFormik } from "formik";
import * as Yup from "yup";
import { updateUserProfileRequest } from "@/actions/userLogin/login";
import { toast } from "react-toastify";
import { activeTabs, gender, localstorageKeys } from "@/utils/constants";
import { useTranslations } from "next-intl";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import dayjs from "dayjs";
import ChangePassword from "@/components/shared/ChangePassword";
import AccountSettingNavTabs from "@/components/shared/AccountSettingNavTabs";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { adminApiRoutes, patientApiRoutes } from "@/api/apiRoutes";
import fetchWrapper from "@/api/fetchWrapper";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import VerifyProfileEmailModal from "@/components/shared/VerifyProfileEmailModal";

const initialState = {
  loadingStates: {
    fetchUserDetails: false,
    saveProfile: false,
    sendOtp: false,
    verifyOtp: false,
  },
  otpModalVisible: false,
  otp: "",
  hideVerify: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_LOADING":
      return {
        ...state,
        loadingStates: {
          ...state.loadingStates,
          [action.key]: action.value,
        },
      };
    case "SET_FIELD":
      return {
        ...state,
        [action.key]: action.value,
      };
    default:
      return state;
  }
}


export default function AccountSettings() {
  const t = useTranslations("AdminAccountSettings");
  const patientT = useTranslations("adminAddNewPatient");
  const formT = useTranslations("patientModule");
  const [userData, setUserData] = useState({});
  const [verifyEmail, setVerifyEmail] = useState({});
  const [activeTab, setActiveTab] = useState(activeTabs.profile);
  const [state, dispatch] = useReducer(reducer, initialState);
  const { loadingStates, otpModalVisible, otp, hideVerify } = state;
  const loggedInUser = JSON.parse(
    getCookieInClient(localstorageKeys.user) || null
  );

  useEffect(() => {
    setActiveTab(activeTabs.profile)
  }, [activeTabs])

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const fetchUserDetails = async () => {
    dispatch({ type: "SET_LOADING", key: "fetchUserDetails", value: true });
    try {
      const data = await fetchWrapper(`${adminApiRoutes.userProfile}`);
      if (data.errors) {
        toast.error(data.errors[0]?.message);
        return;
      }
      setUserData(data?.user);
    } catch (error) {
      toast.error(error || `An Error occurred! `);
    } finally {
      dispatch({ type: "SET_LOADING", key: "fetchUserDetails", value: false });
    }
  };

  // Formik validation schema for change password form
  const validationSchemaProfile = Yup.object({
    name: Yup.string().required(t("Profile.form.nameRequired")),
    phoneNumber: Yup.string().required(t("Profile.form.phoneRequired")),
    email: Yup.string().email(t("Profile.form.emailError")),
  });

  const formikProfile = useFormik({
    initialValues: {
      name: userData?.first_name || "",
      phoneNumber: userData?.contact || "",
      middleName: userData?.middle_name || "",
      lastName: userData?.last_name || "",
      customerId: "",
      dob: dayjs(userData?.date_of_birth).format("YYYY-MM-DD") || "",
      gender: userData?.gender || "",
      email: userData?.email || userData?.unverified_email || "",
    },
    enableReinitialize: true,
    validationSchema: validationSchemaProfile,
    onSubmit: async (values) => {
      //if there are not any changes
      if (!formikProfile.dirty) {
        toast.error(t("Profile.form.noChanges"));
        return;
      }

      dispatch({ type: "SET_LOADING", key: "saveProfile", value: true });
      try {
        const updatedProfileData = {
          first_name: values.name,
          last_name: values.lastName,
          middle_name: values.middleName,
          contact: values.phoneNumber,
          location: values.location,
          gender: values.gender,
          date_of_birth: values.dob,
          email: values.email,
          flahybase_id: values.customerId,
        };
        // request for updated user profile
        const response = await updateUserProfileRequest(
          updatedProfileData,
          loggedInUser.id
        );
        if (response) {
          // display errors in toaster
          if (response.errors) {
            toast.error(response?.errors[0]?.message);
            return;
          }
          // Show success message or redirect to dashboard
          toast.success(response.message);
        }
      } catch (error) {
        // Handle error response
      } finally {
        dispatch({ type: "SET_LOADING", key: "saveProfile", value: false });
      }
    },
  });
  const checkIsEmailVerified = formikProfile?.values?.email && formikProfile?.values?.email?.length !== userData?.email?.length && formikProfile?.values?.email !== userData?.email

  //for getting OTP to verify email
  const handleSendOtp = async () => {
    try {
      const response = await fetchWrapper(patientApiRoutes.sendEmailOtp, {
        method: "POST",
        body: JSON.stringify({
          email: formikProfile.values.email
        }),
      });

      if (response.errors) {
        toast.error(response.errors[0]?.message);
        return;
      }
      dispatch({ type: "SET_LOADING", key: "sendOtp", value: true });
      toast.success(response.message);
    } catch (error) {
      toast.error("Failed to send OTP.");
    } finally {
      dispatch({ type: "SET_LOADING", key: "sendOtp", value: false });
    }
  };

  //for verifying OTP
  const handleVerifyOtp = async () => {
    try {
      const response = await fetchWrapper(patientApiRoutes.verifyEmailOtp, {
        method: "POST",
        body: JSON.stringify({ otp }),
      });

      if (response.errors) {
        toast.error(response.errors[0]?.message);
        return;
      }

      toast.success(response.message);
      dispatch({ type: "SET_FIELD", key: "otpModalVisible", value: false });
      dispatch({ type: "SET_FIELD", key: "hideVerify", value: true });
      dispatch({ type: "SET_FIELD", key: "hideVerify", value: true });
    } catch (error) {
      toast.error("Failed to verify OTP.");
    } finally {
      dispatch({ type: "SET_LOADING", key: "verifyOtp", value: false });
    }
  };

  const handleVerify = () => {
    dispatch({ type: "SET_LOADING", key: "sendOtp", value: true });
    setTimeout(() => {
      dispatch({ type: "SET_FIELD", key: "otpModalVisible", value: true });
      handleSendOtp()
    }, 1000)
  }

  return (
    <div className="min-h-[calc(100vh-77px)]  bg-gray-100 p-4 flex flex-col justify-start">
      <HeaderWithBackButton heading={t("heading")} />
      <div className="bg-white rounded-lg min-h-[calc(100vh-197px)] p-2">
        <AccountSettingNavTabs
          setActiveTab={setActiveTab}
          activeTab={activeTab}
        />
        <div className="p-4 flex-1">
          {activeTab === activeTabs.profile && (
            <form
              onSubmit={formikProfile.handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <InputField
                label={formT("accountSettings.name")}
                name="name"
                type="text"
                value={formikProfile.values.name}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.name}
                touched={formikProfile.touched.name}
              />
              <InputField
                label={formT.rich("accountSettings.middleName", {
                  optional: "",
                })}
                name="middleName"
                type="text"
                value={formikProfile.values.middleName}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.middleName}
                touched={formikProfile.touched.middleName}
              />
              <InputField
                label={formT("accountSettings.lastName")}
                name="lastName"
                type="text"
                value={formikProfile.values.lastName}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.lastName}
                touched={formikProfile.touched.lastName}
              />
              <InputField
                label={formT("accountSettings.contact")}
                name="phoneNumber"
                type="text"
                disabled
                value={formikProfile.values.phoneNumber}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.phoneNumber}
                touched={formikProfile.touched.phoneNumber}
              />
              <InputField
                label={formT("accountSettings.dateOfBirth")}
                name="dob"
                type="date"
                className="text-start"
                value={formikProfile.values.dob}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.dob}
                touched={formikProfile.touched.dob}
              />
              <InputField
                label={t("Profile.form.email")}
                name="email"
                type="text"
                value={formikProfile.values.email}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.email}
                touched={formikProfile.touched.email}
                renderProps={() => (
                  checkIsEmailVerified && !hideVerify && (
                    <div className="absolute right-0 top-5 transform -translate-y-1/2 px-2 py-2 mt-[2px] text-primary text-sm rounded-md cursor-pointer">
                      <PrimaryButton onClick={handleVerify} disabled={loadingStates.sendOtp} bgColour="white">
                        {loadingStates.sendOtp ? <CircularProgressLoader color="green" /> : formT("verify")}
                      </PrimaryButton>
                    </div>
                  )
                )}
              />
              <div>
                <label
                  htmlFor="gender"
                  className="block text-sm font-medium text-lightBlack pb-2"
                >
                  {patientT("form.labels.gender")}
                </label>
                <select
                  id="gender"
                  name="gender"
                  value={formikProfile.values.gender}
                  onChange={formikProfile.handleChange}
                  onBlur={formikProfile.handleBlur}
                  error={formikProfile.errors.gender}
                  touched={formikProfile.touched.gender}
                  className="w-full text-ms px-3 py-2 bg-[#F7F9FB]  rounded h-10 focus:outline-none cursor-pointer border border-inputBorder"
                >
                  <option className="display-style" value={""} disabled>
                    {patientT("form.genderOptions.default")}
                  </option>
                  {gender.map((item) => {
                    return (
                      <option
                        className="display-style"
                        key={`${item.value}-gender`}
                        value={item.value}
                      >
                        {patientT(`form.genderOptions.${item.value.toLowerCase()}`)}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="md:col-span-2 flex justify-end">
                <div className="w-28">
                  <PrimaryButton type={"submit"}>
                    {loadingStates.saveProfile ? <CircularProgressLoader /> : `${patientT('form.submitButton')}`}
                  </PrimaryButton>
                </div>
              </div>
            </form>
          )}
          {activeTab === activeTabs.changePassword && <ChangePassword userData={userData} />}
        </div>
      </div>
      <VerifyProfileEmailModal
        show={otpModalVisible}
        onClose={() => dispatch({ type: "SET_FIELD", key: "otpModalVisible", value: false })}
        handleOtpChange={(value) => dispatch({ type: "SET_FIELD", key: "otp", value })}
        handleVerifyOtp={handleVerifyOtp}
        handleSendOtp={handleSendOtp}
        verifyingLoader={loadingStates.verifyOtp}
      />
    </div>
  );
}
