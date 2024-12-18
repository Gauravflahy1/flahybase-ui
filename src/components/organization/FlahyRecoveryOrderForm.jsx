import React, { useEffect, useState } from "react";
import InputField from "@/ui/form/InputField";
import SecondaryButton from "@/ui/buttons/SecondaryButton";
import Select from "@/ui/form/Select";
import fetchWrapper from "@/api/fetchWrapper";
import { useFormik } from "formik";
import * as Yup from "yup";
import { addLabsFlahyRecoveryOrder } from "@/actions/userLogin/checkLoginType";
import { getValidPayload, todayDate } from "@/utils";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { gender } from "@/utils/constants";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import dayjs from "dayjs";
import { labRoutes } from "@/utils/routes";
import { isValidNumber, noSpacesRegex } from "@/utils/regex";

export default function AddFlahyRecoveryOrder({ onClose }) {
  const [cancerTypes, setCancerTypes] = useState([]);
  const [lookupFields, setLookupFields] = useState(false);
  const [flahyID, setFlahyID] = useState("");
  const [loading, setLoading] = useState();
  const [userID, setUserID] = useState();
  const t = useTranslations("LAB.ADD_FLAHY_RECOVERY_ORDER");
  const uploadT = useTranslations("adminUploadReportForm");
  const adminT = useTranslations("adminAddNewPartner");
  const formT = useTranslations("adminAddNewPatient");
  const router = useRouter();
  const pathname = usePathname();

  const translatedGenderOptions = gender.map((option) => ({
    ...option,
    label: formT(`form.genderOptions.${option.value}`),
  }));

  // Fetch cancer types on component mount
  useEffect(() => {
    const fetchCancerTypes = async () => {
      try {
        const data = await fetchWrapper(`/api/user/get-cancer-types`);
        setCancerTypes(data?.data || []); // Handle undefined `data`
      } catch (error) {
        toast.error(error?.message || "Error in fetching cancer types");
      }
    };
    fetchCancerTypes();
  }, []);

  // Formik initial values and validation schema
  const formik = useFormik({
    initialValues: {
      lab_sample_id: "",
      first_name: "",
      cancer_id: "",
      middle_name: "",
      last_name: "",
      contact: "",
      email: "",
      gender: "",
      date_of_birth: "",
      note: "",
    },
    validationSchema: Yup.object({
      first_name: Yup.string()
        .max(50)
        .matches(noSpacesRegex, `${uploadT("validation.invalid.firstName")}`)
        .required(`${uploadT("validation.firstName")}`),
      cancer_id: Yup.string().required(`${uploadT("validation.cancerId")}`),
      contact: Yup.string()
        .matches(/^\d{10}$/, `${uploadT("validation.contact.valid")}`)
        .required(`${uploadT("validation.contact.valid")}`),
      dob: Yup.date().max(new Date(), adminT("adminAddNewPatient.validationMessages.invalid.dob")), // Ensure the date is not in the future
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const payload = getValidPayload({
          ...values,
          user_id: lookupFields && userID ? userID : null,
        });

        const response = await addLabsFlahyRecoveryOrder(payload);

        if (response.errors) {
          toast.error(response.errors[0].message);
          return;
        }

        toast.success(t("flahyAddedSuccess"));
        setTimeout(() => onClose(), 500);
        router.push(
          pathname.includes(labRoutes.dashboard)
            ? labRoutes.specimenReports
            : labRoutes.dashboard
        );
      } catch (err) {
        toast.error(err.message); // Show error notification
      } finally {
        setLoading(false);
      }
    },
  });

  const handleLookup = async () => {
    try {
      // Ensure `flahyID` is valid
      if (!flahyID) {
        throw new Error(t("flahyIDError"));
      }

      // Await the `fetchWrapper` response
      const response = await fetchWrapper(`/api/report/lookup/${flahyID}`);
      if (response?.errors) {
        toast.error(response?.errors[0]?.message || "An error occurred!");
        return;
      }
      // Ensure response exists and set state accordingly
      if (response.data) {
        // Reset form to ensure no pre-existing data remains
        formik.resetForm();

        // Use Formik's `setValues` to update form fields
        formik.setValues({
          lab_sample_id: response.data.lab_sample_id || "",
          first_name: response.data.first_name || "",
          middle_name: response.data.middle_name || "",
          last_name: response.data.last_name || "",
          contact: response.data.contact || "",
          cancer_id: "",
          email: response.data.email || "",
          gender: response.data.gender || "",
          date_of_birth:
            dayjs(response.data.date_of_birth).format("YYYY-MM-DD") || "",
          note: "",
        });
      }
      setUserID(response.data.user_id);
      setLookupFields(true);
      toast.success(t("flahyUserFetchSuccess"));
    } catch (error) {
      // Optionally, display an error message to the user
      toast.error(error.message || "Unable to fetch Flahy User details");
    } finally {
      setFlahyID("");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 bg-black bg-opacity-30">
      <div className="bg-white rounded-lg w-full max-w-3xl p-6 shadow-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="border-b border-[#F3F3F3]">
          <div>
            <div className="flex justify-between items-center">
              <h2 className="text-xl text-black font-medium">{t("heading")}</h2>
              <button
                onClick={onClose}
                className="text-green-600 hover:bg-green-100 rounded-full p-1"
              >
                <svg
                  width="29"
                  height="29"
                  viewBox="0 0 29 29"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="14.5" cy="14.5" r="14.5" fill="#D8E8D4"></circle>
                  <rect
                    x="10.2363"
                    y="9"
                    width="15.0897"
                    height="1.67664"
                    transform="rotate(45.3023 10.2363 9)"
                    fill="#3B8C27"
                  ></rect>
                  <rect
                    x="20.9001"
                    y="10.2417"
                    width="15.0897"
                    height="1.67663"
                    transform="rotate(135.302 20.9001 10.2417)"
                    fill="#3B8C27"
                  ></rect>
                </svg>
              </button>
            </div>
            <p className="text-sm text-[#706E6E] mb-4">
              {t("subHeading")}
            </p>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-4 mt-4" onSubmit={formik.handleSubmit}>
          {/* FR User Lookup */}
          <div className="grid grid-cols-1 md:grid-cols-3 md:gap-4">
            <div className="col-span-2 mb-4 md:mb-0">
              <InputField
                type="text"
                placeholder={t("patientPhoneOrFlahyIDPlaceholder")}
                className="flex-1 border border-gray-300 p-2 rounded-md mr-4 w-full"
                onChange={(e) => setFlahyID(e.target.value)}
                value={flahyID}
              />
            </div>
            <div className="flex items-end">
              <SecondaryButton type="button" onClick={handleLookup}>
                {t("lookUp")}
              </SecondaryButton>
            </div>
          </div>

          {/* divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-gray-300 border-dashed"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-2 text-sm text-gray-500">{t("createNewOne")}</span>
            </div>
          </div>

          {/* Other fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <InputField
              name="lab_sample_id"
              label={t("sourceID")}
              type="text"
              placeholder={t("sourceID")}
              error={formik.errors.lab_sample_id}
              touched={formik.touched.lab_sample_id}
              disabled={lookupFields}
              value={formik.values.lab_sample_id}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            <Select
              name="cancer_id"
              label={t("cancerType")}
              options={cancerTypes?.map(({ name, id }) => {
                return { label: name, value: id };
              })}
              value={formik.values.cancer_id}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.cancer_id}
              touched={formik.touched.cancer_id}
            />
            <InputField
              name="first_name"
              placeholder={t("firstName")}
              label={t("firstName")}
              type="text"
              error={formik.errors.first_name}
              touched={formik.touched.first_name}
              disabled={lookupFields}
              value={formik.values.first_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            <InputField
              name="middle_name"
              type="text"
              label={t.rich("middleName", {
                optional: <span className="text:sm font-light">{t("optional")}</span>,
              })}
              placeholder={t("middleName", { optional: '' })}
              disabled={lookupFields}
              value={formik.values.middle_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            <InputField
              name="last_name"
              type="text"
              placeholder={t("lastName")}
              label={t("lastName")}
              disabled={lookupFields}
              value={formik.values.last_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            <InputField
              name="email"
              type="email"
              placeholder={t("email")}
              label={t("email")}
              disabled={lookupFields}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            <Select
              name="gender"
              label={t("gender")}
              options={translatedGenderOptions}
              disabled={lookupFields}
              value={formik.values.gender}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            <InputField
              name="contact"
              label={uploadT("enterContact")}
              placeholder={uploadT("phoneNo")}
              type="text"
              maxLength={10}
              onInput={(e) => {
                e.target.value = e.target.value
                  .replace(isValidNumber, "")
                  .slice(0, 10);
              }}
              disabled={lookupFields}
              className="font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none"
              value={formik.values.contact}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.contact}
              touched={formik.touched.contact}
            />

            <InputField
              name="date_of_birth"
              label={t("dateOfBirth")}
              placeholder={t("dateOfBirth")}
              type="date"
              disabled={lookupFields}
              value={formik.values.date_of_birth}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.date_of_birth}
              touched={formik.touched.date_of_birth}
              max={todayDate} // Get today's date in yyyy-mm-dd format (if the type is "date")
            />
          </div>
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-lightBlack pb-2">
              {t("description")}
            </label>
            <textarea
              name="note"
              label={t("description")}
              placeholder={t("description")}
              className="font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none h-24"
              value={formik.values.note}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={lookupFields}
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end mt-4">
            <button
              type="submit"
              className="bg-primary hover:bg-green-600 text-white px-6 py-2 rounded"
            >
              {loading ? <CircularProgressLoader /> : t("save")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
