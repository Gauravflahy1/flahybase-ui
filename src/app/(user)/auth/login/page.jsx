"use client";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React from "react";

export default function PatientDashboardLogin() {
  const searchParams = useSearchParams();
  const username = searchParams.get("username");
  return (
    <div className='flex min-h-screen items-center justify-center bg-[url("/bg_img.png")] bg-cover bg-center bg-no-repeat'>
      <div className='w-full max-w-md bg-white rounded-lg shadow-lg p-8 bg-white/90 backdrop-blur-md border border-green-400'>
        <div className='text-center mb-6'>
          <Image
            width={50}
            height={50}
            src='/flahybaseIcon.png'
            alt='Logo'
            className='mx-auto w-20'
          />
          <h2 className='text-2xl font-bold text-gray-800'>FLAHYRECOVERY</h2>
          <h3 className='text-lg font-semibold text-gray-600 mt-2'>
            Welcome to the Patient Dashboard
          </h3>
          <p className='text-gray-500'>Please enter your Password</p>
        </div>
        <form className='space-y-6'>
          <div className='relative'>
            <input
              type='password'
              placeholder='Password'
              className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500'
            />
            <span className='absolute inset-y-0 right-3 flex items-center'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'
                strokeWidth={1.5}
                stroke='currentColor'
                className='w-5 h-5 text-gray-500 cursor-pointer'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M15.75 9.75l-7.5 7.5m0-7.5l7.5 7.5'
                />
              </svg>
            </span>
          </div>
          <button className='w-full bg-green-600 text-white py-2 rounded-md font-semibold hover:bg-green-700 transition'>
            Login
          </button>
          <div className='flex items-center justify-between'>
            <hr className='w-1/3 border-gray-300' />
            <span className='text-gray-500 text-sm'>OR</span>
            <hr className='w-1/3 border-gray-300' />
          </div>
          <button className='w-full border border-green-600 text-green-600 py-2 rounded-md font-semibold hover:bg-green-50 transition'>
            Login with OTP
          </button>
        </form>
      </div>
    </div>
  );
}
