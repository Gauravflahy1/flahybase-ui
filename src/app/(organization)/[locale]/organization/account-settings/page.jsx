"use client";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import Image from "next/image";
import { useState } from "react";
import InputField from "@/ui/form/InputField";

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className='min-h-screen bg-gray-100 p-4 flex flex-col justify-start'>
      <div className='bg-white shadow-lg rounded-lg w-full'>
        <div className='flex items-center mb-6 p-4'>
          <button className='text-gray-500 hover:text-gray-700 mr-4 text-xl'>
            &#8592;
          </button>
          <h2 className='text-2xl font-semibold'>Account Settings</h2>
        </div>
        <div className='flex border-b mb-4 w-1/3'>
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex-1 text-center p-2 ${
              activeTab === "profile" ? "border-green-500 border-b-2" : ""
            }`}>
            <span className={`inline-flex items-center ${activeTab === "profile" ? 'text-btnPrimaryBg' : 'text-lightBlack'}`}>
              <span className='mr-2'>
                <Image
                  width={20}
                  height={20}
                  alt='profile-icon'
                  src={"/profile.svg"}
                />
              </span>{" "}
              Profile
            </span>
          </button>
          <button
            onClick={() => setActiveTab("change-password")}
            className={`flex-1 text-center p-2 ${
              activeTab === "change-password"
                ? "border-green-500 border-b-2"
                : ""
            }`}>
            <span className={`inline-flex items-center ${activeTab === "change-password" ? 'text-btnPrimaryBg' : 'text-lightBlack'}`}>
              <span className='mr-2'>
                <Image
                  width={20}
                  height={20}
                  alt='password-icon'
                  src={"/password.svg"}
                />
              </span>{" "}
              Change Password
            </span>
          </button>
        </div>

        <div className='p-4 flex-1'>
          {activeTab === "profile" && (
            <form className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <InputField
                name='Name'
                type='text'
              />
              <InputField
                name='Phone Number'
                type='text'
              />
              <InputField
                name='Email'
                type='email'
              />
              <InputField
                name='Location'
                type='text'
              />
              <div className='md:col-span-2 flex justify-end'>
                <div className=''>
                  <PrimaryButton>Save</PrimaryButton>
                </div>
              </div>
            </form>
          )}

          {activeTab === "change-password" && (
            <form className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <InputField
                name='Current Password'
                type='password'
              />
              <InputField
                name='New Password'
                type='password'
              />
              <InputField
                name='Confirm Password'
                type='password'
              />
              <div className='md:col-span-2 flex justify-end'>
                <div className='w-40'>
                  <PrimaryButton>Change password</PrimaryButton>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
