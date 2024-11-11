import React from "react";
import InputField from "@/ui/form/InputField";
import SecondaryButton from "@/ui/buttons/SecondaryButton";
import Select from "@/ui/form/Select";

export default function AddFlahyRecoveryOrder({ onClose }) {
  return (
    <div className='fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center p-4'>
      <div className='bg-white rounded-lg w-full max-w-3xl p-6 shadow-lg'>
        <div className='bg-gray-100 flex items-center justify-center p-4'>
          <div className='bg-white shadow-lg rounded-lg w-full max-w-2xl p-6'>
            <div className='flex justify-between items-center mb-4'>
              <h2 className='text-xl font-semibold'>
                Add Flahy Recovery Order
              </h2>
              <button
                onClick={onClose}
                className='text-green-500 hover:text-green-700 text-xl'>
                &times;
              </button>
            </div>
            <form>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
                <div className='col-span-2 flex items-center'>
                  <input
                    type='text'
                    placeholder='Enter Patient Phone Number/Flahy ID'
                    className='flex-1 border border-gray-300 p-2 rounded-md mr-4'
                  />
                  <div className='w-[200px]'>
                    <SecondaryButton>Look up</SecondaryButton>
                  </div>
                </div>
                <InputField
                  name='Source ID'
                  type='text'
                />
                <Select
                  label='Select Cancer Type'
                  options={["Type 1", "Type 2"]}
                />
                <InputField
                  name='First Name'
                  type='text'
                />
                <InputField
                  name='Middle Name'
                  type='text'
                />
                <InputField
                  name='Last Name'
                  type='text'
                />
                <InputField
                  name='Email'
                  type='email'
                />
                <Select
                  label='Select Gender'
                  options={["Male", "Female", "Other"]}
                />
                <InputField
                  name='Date of Birth'
                  type='date'
                />
              </div>
              <div>
                <label className='block text-sm font-medium'>Description</label>
                <textarea
                  placeholder='Enter Description'
                  className='w-full border border-gray-300 p-2 rounded h-24'
                />
              </div>
              <div className='flex justify-end mt-4'>
                <button
                  type='submit'
                  className='bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded'>
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
