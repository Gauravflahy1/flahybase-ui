// src/app/account-settings/page.js
"use client";
import { useState } from "react";

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className='min-h-screen bg-gray-100 p-4 flex justify-center items-center'>
      <div className='bg-white shadow-lg rounded-lg w-full max-w-4xl p-6'>
        <div className='flex items-center mb-6'>
          <button className='text-gray-500 hover:text-gray-700 mr-4 text-xl'>
            &#8592;
          </button>
          <h2 className='text-2xl font-semibold'>Account Setting</h2>
        </div>

        <div className='flex border-b mb-4'>
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex-1 text-center p-2 ${
              activeTab === "profile" ? "border-green-500 border-b-2" : ""
            }`}>
            <span className='inline-flex items-center'>
              <span className='mr-2'>👤</span> Profile
            </span>
          </button>
          <button
            onClick={() => setActiveTab("change-password")}
            className={`flex-1 text-center p-2 ${
              activeTab === "change-password"
                ? "border-green-500 border-b-2"
                : ""
            }`}>
            <span className='inline-flex items-center'>
              <span className='mr-2'>🔒</span> Change Password
            </span>
          </button>
        </div>

        {activeTab === "profile" && (
          <form className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <input
              type='text'
              placeholder='Enter Name'
              className='border p-2 rounded'
            />
            <input
              type='text'
              placeholder='Enter Phone Number'
              className='border p-2 rounded'
            />
            <input
              type='email'
              placeholder='Enter Email'
              className='border p-2 rounded'
            />
            <input
              type='text'
              placeholder='Enter Location'
              className='border p-2 rounded'
            />
            <div className='md:col-span-2 flex justify-end'>
              <button
                type='submit'
                className='bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600'>
                Save
              </button>
            </div>
          </form>
        )}

        {activeTab === "change-password" && (
          <form className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <input
              type='password'
              placeholder='Current Password'
              className='border p-2 rounded'
            />
            <input
              type='password'
              placeholder='New Password'
              className='border p-2 rounded'
            />
            <input
              type='password'
              placeholder='Confirm Password'
              className='border p-2 rounded'
            />
            <div className='md:col-span-2 flex justify-end'>
              <button
                type='submit'
                className='bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600'>
                Change password
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
