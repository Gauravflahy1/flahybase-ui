import React, { useEffect, useState, useMemo } from "react";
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
import CloseModalButton from "../shared/CloseModal";
import { adminApiRoutes } from "@/api/apiRoutes";

export default function AddFlahyRecoveryOrder({ onClose }) {
  const [cancerTypes, setCancerTypes] = useState([]);
  const [products, setProducts] = useState([]);
  const [lookupFields, setLookupFields] = useState(false);
  const [flahyID, setFlahyID] = useState("");
  const [loading, setLoading] = useState(false);
  const [userID, setUserID] = useState();

  const t = useTranslations("LAB.ADD_FLAHY_RECOVERY_ORDER");
  const responseT = useTranslations("responses.error");
  const uploadT = useTranslations("adminUploadReportForm");
  const formT = useTranslations("adminAddNewPatient");
  const router = useRouter();
  const pathname = usePathname();

  const translatedGenderOptions = gender.map((option) => ({
    ...option,
    label: formT(`form.genderOptions.${option.value}`),
  }));

  // Fetch cancer types and products
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cancerData, productData] = await Promise.all([
          fetchWrapper(adminApiRoutes.getCancerType),
          fetchWrapper("/products"),
        ]);
        setCancerTypes(cancerData?.data || []);
        setProducts(productData || []);
      } catch (error) {
        toast.error(error?.message || "Failed to load data");
      }
    };
    fetchData();
  }, []);

  // Base schema generator
  const getValidationSchema = (isFlahyRecovery) =>
    Yup.object({
      first_name: Yup.string()
        .max(50)
        .matches(noSpacesRegex, `${uploadT("validation.invalid.firstName")}`)
        .required(`${uploadT("validation.firstName")}`),
      cancer_id: isFlahyRecovery
        ? Yup.string().required(`${uploadT("validation.cancerId")}`)
        : Yup.string().notRequired(),
      product_name: Yup.string().required("Product is required"),
      contact: Yup.string()
        .matches(/^\d{10}$/, `${uploadT("validation.contact.valid")}`)
        .required(`${uploadT("validation.contact.valid")}`),
    });

  // Formik initialization
  const formik = useFormik({
    initialValues: {
      lab_sample_id: "",
      first_name: "",
      middle_name: "",
      last_name: "",
      cancer_id: "",
      product_name: "",
      order_id: "",
      contact: "",
      email: "",
      gender: "",
      date_of_birth: "",
      note: "",
    },
    validationSchema: getValidationSchema(false),
    validateOnChange: true,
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
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    },
  });

  // Dynamically update validation schema when product changes
  useEffect(() => {
    const isFlahyRecovery = formik.values.product_name === "flahyrecovery";
    const dynamicSchema = getValidationSchema(isFlahyRecovery);
    formik.validateForm(dynamicSchema);
    // re-run validation automatically
  }, [formik.values.product_name]);

  const handleLookup = async () => {
    try {
      if (!flahyID) throw new Error(t("flahyIDError"));
      const response = await fetchWrapper(`/api/report/lookup/${flahyID}`);

      if (response?.errors) {
        toast.error(response?.errors[0]?.message || `${responseT("tryAgain")}`);
        return;
      }

      if (response.data) {
        formik.resetForm();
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
      toast.error(error.message || "Unable to fetch Flahy User details");
    } finally {
      setFlahyID("");
    }
  };

  const isFlahyRecovery = formik.values.product_name === "flahyrecovery";

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 bg-black bg-opacity-30">
      <div className="bg-white rounded-lg w-full max-w-3xl p-6 shadow-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="border-b border-[#F3F3F3] mb-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl text-black font-medium">{t("heading")}</h2>
            <CloseModalButton onClose={onClose} />
          </div>
          <p className="text-sm text-[#706E6E]">{t("subHeading")}</p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={formik.handleSubmit}>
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

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300 border-dashed"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-2 text-sm text-gray-500">
                {t("createNewOne")}
              </span>
            </div>
          </div>

          {/* Fields */}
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
              name="product_name"
              label="Product"
              options={(products || []).map((product) => ({
                label: product.name,
                value: product.slug,
              }))}
              value={formik.values.product_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.product_name}
              touched={formik.touched.product_name}
            />

            <InputField
              name="order_id"
              placeholder="Enter Order Id (Optional)"
              label="Order Id (Optional)"
              type="text"
              error={formik.errors.order_id}
              touched={formik.touched.order_id}
              disabled={lookupFields}
              value={formik.values.order_id}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {/* ✅ Cancer Type only for FlahyRecovery */}
            {isFlahyRecovery && (
              <Select
                name="cancer_id"
                label={t("cancerType")}
                options={cancerTypes.map(({ name, id }) => ({
                  label: name,
                  value: id,
                }))}
                value={formik.values.cancer_id}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.errors.cancer_id}
                touched={formik.touched.cancer_id}
              />
            )}

            {/* Other Inputs */}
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
                optional: (
                  <span className="text:sm font-light">{t("optional")}</span>
                ),
              })}
              placeholder={"Middle Name (Optional)"}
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
              max={todayDate}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-lightBlack pb-2">
              {t("description")}
            </label>
            <textarea
              name="note"
              placeholder={t("description")}
              className="font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none h-24"
              value={formik.values.note}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={lookupFields}
            />
          </div>

          {/* Submit */}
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
