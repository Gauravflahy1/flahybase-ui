import React from "react";
import Image from "next/image";
import PrimaryButton from "@/ui/buttons/PrimaryButton";

export default function Signup() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat bg-[url("/bg_img.png")]'>
      {/* Content Area */}
      <div className='w-full max-w-md rounded-lg shadow-lg p-6 bg-white/90 backdrop-blur-md'>
        <div className='text-center mb-6'>
          <Image
            width={50}
            height={50}
            src='/flahybaseIcon.png'
            alt='Logo'
            className='mx-auto w-20'
          />
          <h2 className='text-2xl font-bold'>Welcome!</h2>
          <p className='text-gray-600'>Let&apos;s set up your profile.</p>
        </div>
        <form className='space-y-4'>
          <div className='flex gap-2'>
            <div>
              <label
                htmlFor='firstName'
                className='block text-sm font-medium'>
                First Name
              </label>
              <input
                id='firstName'
                type='text'
                placeholder='First Name'
                className='input-field'
              />
            </div>
            <div>
              <label
                htmlFor='middleName'
                className='block text-sm font-medium'>
                Middle Name
              </label>
              <input
                id='middleName'
                type='text'
                placeholder='Middle Name'
                className='input-field'
              />
            </div>
          </div>
          <div className='flex gap-2'>
            <div>
              <label
                htmlFor='lastName'
                className='block text-sm font-medium'>
                Last Name
              </label>
              <input
                id='lastName'
                type='text'
                placeholder='Last Name'
                className='input-field'
              />
            </div>
            <div>
              <label
                htmlFor='email'
                className='block text-sm font-medium'>
                Email
              </label>
              <input
                id='email'
                type='email'
                placeholder='Email'
                className='input-field'
              />
            </div>
          </div>
          <div className='flex gap-2'>
            <div>
              <label
                htmlFor='phone'
                className='block text-sm font-medium'>
                Phone Number
              </label>
              <input
                id='phone'
                type='tel'
                placeholder='Phone Number'
                className='input-field'
              />
            </div>
            <div>
              <label
                htmlFor='dob'
                className='block text-sm font-medium'>
                DOB
              </label>
              <input
                id='dob'
                type='date'
                placeholder='DOB'
                className='input-field'
              />
            </div>
          </div>
          <div className='flex gap-2'>
            <div>
              <label
                htmlFor='otp'
                className='block text-sm font-medium'>
                Enter OTP
              </label>
              <input
                id='otp'
                type='text'
                placeholder='Enter OTP'
                className='input-field'
              />
            </div>
            <div>
              <label
                htmlFor='gender'
                className='block text-sm font-medium'>
                Gender
              </label>
              <select
                id='gender'
                className='input-field'>
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
          </div>
          <div className='flex items-start gap-2'>
            <input
              type='checkbox'
              id='terms'
              className='mt-1'
            />
            <label
              htmlFor='terms'
              className='text-sm'>
              I accept all the{" "}
              <a
                href='#'
                className='text-blue-600'>
                Terms & Conditions
              </a>{" "}
              and{" "}
              <a
                href='#'
                className='text-blue-600'>
                Privacy Policy
              </a>
              .
            </label>
          </div>
          <PrimaryButton>Continue Profile</PrimaryButton>
        </form>{" "}
      </div>
    </div>
  );
}
