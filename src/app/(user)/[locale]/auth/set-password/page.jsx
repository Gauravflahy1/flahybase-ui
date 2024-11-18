"use client";
import Image from "next/image";
import React from "react";
export default function SetPassword() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-[url("/bg_img.png")] bg-cover bg-center bg-no-repeat'>
      <div className='w-full max-w-md bg-white rounded-lg shadow-lg p-6 bg-white/90 backdrop-blur-md'>
        <div className='text-center mb-6'>
          <Image
            width={50}
            height={50}
            src='/flahybaseIcon.png'
            alt='Logo'
            className='mx-auto w-20'
          />
          <h2 className='text-2xl font-bold'>Set Password</h2>
          <p className='text-gray-600'>
            Create a strong password to protect your account
          </p>
        </div>
        <form className='space-y-4'>
          <div>
            <input
              type='password'
              placeholder='New Password'
              className='input-field'
            />
          </div>
          <div>
            <input
              type='password'
              placeholder='Confirm Password'
              className='input-field'
            />
          </div>
          <div className='flex justify-between'>
            <button className='btn-primary w-[48%]'>Save</button>
            <button className='btn-secondary w-[48%]'>Skip for Now</button>
          </div>
        </form>
      </div>
    </div>
  );
}
