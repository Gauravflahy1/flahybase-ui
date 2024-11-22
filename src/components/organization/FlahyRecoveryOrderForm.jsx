import React, { useEffect, useState } from "react";
import InputField from "@/ui/form/InputField";
import SecondaryButton from "@/ui/buttons/SecondaryButton";
import Select from "@/ui/form/Select";
import fetchWrapper from "@/api/fetchWrapper";

export default function AddFlahyRecoveryOrder({ onClose }) {
  const [cancerTypes, setCancerTypes] = useState([]);

  // Fetch cancer types on component mount
  useEffect(() => {
    const fetchCancerTypes = async () => {
      try {
        const response = await fetchWrapper(`/api/user/get-cancer-types`);
        const data = await response.json();
        setCancerTypes(data?.data || []); // Handle undefined `data`
      } catch (error) {
        console.error("Error fetching cancer types:", error);
      }
    };
    fetchCancerTypes();
  }, []);

  return (
    <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center p-4">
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
        <form>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Patient Lookup */}
            <div className="col-span-2 flex items-center">
              <input
                type="text"
                placeholder="Enter Patient Phone Number/Flahy ID"
                className="flex-1 border border-gray-300 p-2 rounded-md mr-4"
              />
              <div className="w-[200px]">
                <SecondaryButton>Look up</SecondaryButton>
              </div>
            </div>

            {/* Input Fields */}
            <InputField name="Source ID" type="text" />
            <Select
              label="Select Cancer Type"
              options={cancerTypes.map(({ name }) => name)}
            />
            <InputField name="First Name" type="text" />
            <InputField name="Middle Name" type="text" />
            <InputField name="Last Name" type="text" />
            <InputField name="Email" type="email" />
            <Select label="Select Gender" options={["Male", "Female", "Other"]} />
            <InputField name="Date of Birth" type="date" />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea
              placeholder="Enter Description"
              className="w-full border border-gray-300 p-2 rounded h-24"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end mt-4">
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
