import React from "react";
import Image from "next/image";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { gender } from "@/utils/constants";

export default function Signup() {
  return (
    <div className='flex min-h-screen h-auto items-center justify-center bg-[url("/images/auth-bg.svg")] bg-cover bg-center bg-no-repeat py-3'>
      {/* Content Area */}
      <div className='rounded-xl px-8 py-10 w-[calc(100%-30px)] max-w-[582px] text-center bg-white/30 backdrop-blur-md bg-opacity-20'>
        <div className='text-center mb-6'>
          <Image
            width={345}
            height={47}
             src='/images/flahybase-logo.svg'
            alt='Logo'
            className="m-auto"
          />
        </div>
          <h2 className='text-2xl font-semibold'>Welcome to</h2>
          <h2 className='text-2xl font-semibold mb-3'>the Patient Dashboard</h2>
          <p className='text-sm text-gray-500 mb-6 '>
          Please enter your login details to access the patient panel.
          </p>
          
        <form>
          <div className='flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4'>
            <div className="w-full sm:w-1/2">
              <label
                htmlFor='firstName'
                className='block text-sm text-13 font-semibold text-lightBlack'>
                First Name
              </label>
              <input
                id='firstName'
                type='text'
                placeholder='Enter First Name'
                className='h-[42px] border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1'
              />
            </div>
            
            <div className="w-full sm:w-1/2">
              <label
                htmlFor='middleName'
                className='block text-sm text-13 font-semibold text-lightBlack'>
                Middle Name
              </label>
              <input
                id='middleName'
                type='text'
                placeholder='Enter Middle Name'
                className='h-[42px] border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1'
              />
            </div>
          </div>

          <div className='flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4'>
            <div className="w-full sm:w-1/2">
              <label
                htmlFor='lastName'
                className='block text-sm text-13 font-semibold text-lightBlack'>
                Last Name
              </label>
              <input
                id='lastName'
                type='text'
                placeholder='Enter Last Name'
                className='h-[42px] border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1'
              />
            </div>
            <div className="w-full sm:w-1/2">
              <label
                htmlFor='email'
                className='block text-sm text-13 font-semibold text-lightBlack'>
                Email
              </label>
              <input
                id='email'
                type='email'
                placeholder='Email'
                className='h-[42px] border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1'
              />
            </div>
          </div>

          <div className='flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4'>
            <div className="w-full sm:w-1/2">
              <label
                htmlFor='phone'
                className='block text-sm text-13 font-semibold text-lightBlack'>
                Phone Number
              </label>
              <input
                id='phone'
                type='tel'
                placeholder='Phone Number'
                className='h-[42px] border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1'
              />
            </div>
            <div className="w-full sm:w-1/2">
              <label
                htmlFor='dob'
                className='block text-sm text-13 font-semibold text-lightBlack'>
                DOB
              </label>
              <input
                id='dob'
                type='date'
                placeholder='DOB'
                className='h-[42px] border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1'
              />
            </div>
          </div>

          <div className='flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4'>
            <div className="w-full sm:w-1/2">
              <label
                htmlFor='otp'
                className='block text-sm text-13 font-semibold text-lightBlack'>
                Enter OTP
              </label>
              <input
                id='otp'
                type='text'
                placeholder='Enter OTP'
                className='h-[42px] border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1'
              />
            </div>
            <div className="w-full sm:w-1/2">
              <label
                htmlFor='gender'
                className='block text-sm text-13 font-semibold text-lightBlack'>
                Gender
              </label>
              <select
                id='gender'
                className='h-[42px] border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1 bg-white'>
                {gender.map((item)=>{
                  return <option key={item} value={item.value}>{item.label}</option>
                })}
              </select>
            </div>
          </div>

         <div className='flex gap-1 text-left mb-6'>
            <input
              type='checkbox'
              id='terms'
              className='scale-150 mr-3'
            />
            <label
              htmlFor='terms'
              className='text-sm text-[#818995]'>
              I accept all the{" "}
              <a
                href='#'
                className='text-primary'>
                Terms & Conditions
              </a>{" "}
              and{" "}
              <a
                href='#'
                className='text-primary'>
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
