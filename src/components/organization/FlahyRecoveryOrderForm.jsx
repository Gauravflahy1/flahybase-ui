import React, { useEffect, useState } from "react";
import InputField from "@/ui/form/InputField";
import SecondaryButton from "@/ui/buttons/SecondaryButton";
import Select from "@/ui/form/Select";
import fetchWrapper from "@/api/fetchWrapper";
import { useFormik } from "formik";
import * as Yup from "yup";
import { addLabsFlahyRecoveryOrder } from "@/actions/userLogin/checkLoginType";
import { getValidPayload } from "@/utils";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { genderOptions, REPORT_TYPE } from "@/utils/constants";

export default function AddFlahyRecoveryOrder({ onClose }) {
  const [cancerTypes, setCancerTypes] = useState([]);
  const [lookupFields, setLookupFields] = useState(false);
  const [flahyID, setFlahyID] = useState("FR0693E8");
  const [loading, setLoading] = useState();

  // Fetch cancer types on component mount
  useEffect(() => {
    const fetchCancerTypes = async () => {
      try {
        const data = await fetchWrapper(`/api/user/get-cancer-types`);
        setCancerTypes(data?.data || []); // Handle undefined `data`
      } catch (error) {
        console.error("Error fetching cancer types:", error);
      }
    };
    fetchCancerTypes();
  }, []);

  // Formik initial values and validation schema
  const formik = useFormik({
    initialValues: {
      first_name: "",
      cancer_id: "",
      middle_name: "",
      last_name: "",
      email: "",
      gender: "",
      dob: "",
      description: "",
    },
    validationSchema: Yup.object({
      first_name: Yup.string().required("First name is required"),
      cancer_id: Yup.string().required("Please select a cancer type"),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const payload = getValidPayload({
          ...values,
          report_type: lookupFields ? REPORT_TYPE.userAndReport : REPORT_TYPE.onlyReport,
        });
        const data = await addLabsFlahyRecoveryOrder(payload);
        toast.success('Flahy Recovery order added successfully')
        setTimeout(() => (onClose()), 500);
      } catch (err) {
        console.log({ err })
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
        throw new Error("Flahy ID is required for lookup.");
      }

      // Await the `fetchWrapper` response
      const { data } = await fetchWrapper(`/api/user/${flahyID}`);

      // Ensure response exists and set state accordingly
      if (data) {
        // Use Formik's `setValues` to update form fields
        formik.setValues({
          first_name: data.first_name || "",
          cancer_id: data.cancer_id || "",
          middle_name: data.middle_name || "",
          last_name: data.last_name || "",
          email: data.email || "",
          gender: data.gender || "",
          dob: data.date_of_birth || "",
          description: data.description || "",
        });
      }
      setLookupFields(true);
      toast.success('Flahy User details fetched successfully')
    } catch (error) {
      // Optionally, display an error message to the user
      toast.success(error.message || 'Unable to fetch Flahy User details')
    }
  };


  return (
    <div className="fixed inset-0 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-3xl">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Add Flahy Recovery Order</h2>
          <button
            onClick={onClose}
            className="text-green-500 hover:text-green-700 text-xl"
          >
            &times;
          </button>
        </div>

        {/* Form */}
        <form onSubmit={formik.handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">

            {/* Patient Lookup */}
            <div className="col-span-2 flex items-center">
              <input
                type="text"
                placeholder="Enter Patient Phone Number/Flahy ID"
                className="flex-1 border border-gray-300 p-2 rounded-md mr-4"
                onChange={(e) => setFlahyID(e.target.value)}
                value={flahyID}
              />
              <div className="w-[200px]">
                <SecondaryButton type="button" onClick={handleLookup}>Look up</SecondaryButton>
              </div>
            </div>

            {/* Input Fields */}
            <InputField
              name="Source ID"
              type="text"
              placeholder="Source ID"
              {...formik.getFieldProps("middle_name")}
            />

            <Select
              name="cancer_id"
              label="Cancer Type"
              options={cancerTypes?.map(({ name, id }) => { return { label: name, value: id } })}
              value={formik.values.cancer_id}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.first_name}
              touched={formik.touched.first_name}
            />

            <InputField
              name="first_name"
              placeholder="First Name"
              type="text"
              error={formik.errors.first_name}
              touched={formik.touched.first_name}
              disabled={lookupFields}
              {...formik.getFieldProps("first_name")} />

            <InputField
              name="middle_name"
              type="text"
              placeholder="Middle Name"
              disabled={lookupFields}
              {...formik.getFieldProps("middle_name")} />

            <InputField
              name="last_name"
              type="text"
              placeholder="Last Name"
              disabled={lookupFields}
              {...formik.getFieldProps("last_name")} />

            <InputField
              name="email"
              type="email"
              placeholder="Email"
              disabled={lookupFields}
              {...formik.getFieldProps("email")} />

            <Select
              name="gender"
              label="Gender"
              options={genderOptions}
              disabled={lookupFields}
              {...formik.getFieldProps("gender")} />

            <InputField
              name="dob"
              placeholder="Date of birth"
              type="date"
              disabled={lookupFields}
              {...formik.getFieldProps("dob")} />

          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea
              name="description"
              placeholder="Enter Description"
              className="w-full border border-gray-300 p-2 rounded h-24"
              {...formik.getFieldProps("description")}
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end mt-4">
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded"
            >
              {loading ? <CircularProgressLoader /> : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
