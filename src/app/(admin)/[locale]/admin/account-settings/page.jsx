// src/app/account-settings/page.js
"use client";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AccountSettings() {

  const t = useTranslations('AdminAccountSettings')
  const [activeTab, setActiveTab] = useState("profile");
  const router = useRouter()

  return (
    <div className='min-h-screen bg-gray-100 flex flex-col gap-4 p-4 flex justify-center items-center text-black'>
       <div className="flex items-center gap-2 text-black bg-white p-6 border rounded w-full"><button
          onClick={() => router.back(-1)}
          className="bg-gray-100 px-3 py-2 border rounded disabled:opacity-50"
        >
          {"<"}
        </button>
          <div className="text-2xl font-semibold">{t('heading')}</div>
        </div>
      <div className='flex flex-col h-screen bg-white shadow-lg rounded-lg w-full pt-4'>
       
        <div className='pl-4 flex border-b mb-4'>
          <button
            onClick={() => setActiveTab("profile")}
            className={`text-center p-2 ${activeTab === "profile" ? "border-green-500 border-b-2" : ""
              }`}>
            <span className='inline-flex items-center'>
              <span className='mr-2'>
                <Image
                src='/Profile.png'
                alt='Logo'
                width={20}
                height={20}
              /> 
              </span> {t('Profile.heading')}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("change-password")}
            className={`text-center p-2 ${activeTab === "change-password"
                ? "border-green-500 border-b-2"
                : ""
              }`}>
            <span className='inline-flex items-center'>
              <span className='mr-2'><Image
                src='/ChangePassword.png'
                alt='Logo'
                width={15}
                height={15} /></span> {t('ChangePassword.heading')}
            </span>
          </button>
        </div>

        {activeTab === "profile" && (
          <form className='grid grid-cols-1 md:grid-cols-2 gap-4 p-4'>
            <div className="flex flex-col gap-2">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Name
            </label>
            <input
              type='text'
              placeholder={t('Profile.namePlaceholder')}
              className='border p-2 rounded w-full'
            />
            </div>
            <div className="flex flex-col gap-2">
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700"
            >
              Phone No.
            </label>
            <input
              type='text'
              placeholder={t('Profile.phonePlaceholder')}
              className='border p-2 rounded w-full'
            />
            </div>
            <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type='email'
              placeholder={t('Profile.emailPlaceholder')}
              className='border p-2 rounded w-full'
            />
            </div>
            {/* <input
              type='text'
              placeholder='Enter Location'
              className='border p-2 rounded'
            /> */}
            <div className='md:col-span-2 flex justify-end'>
              <button
                type='submit'
                className='bg-green-500 text-white font-medium px-6 py-2 rounded hover:bg-green-600'>
                Save
              </button>
            </div>
          </form>
        )}

        {activeTab === "change-password" && (
          <form className='grid grid-cols-1 md:grid-cols-2 gap-4 p-4'>
            <div className="flex flex-col gap-2">
            <label
              htmlFor="currentPassword"
              className="block text-sm font-medium text-gray-700"
            >
              {t('ChangePassword.currentPasswordPlaceholder')}
            </label>
            <input
              type='password'
              placeholder={t('ChangePassword.currentPasswordPlaceholder')}
              className='border p-2 rounded w-full'
            />
            </div>
            <div className="flex flex-col gap-2">
            <label
              htmlFor="newPassword"
              className="block text-sm font-medium text-gray-700"
            >
              {t('ChangePassword.newPasswordPlaceholder')}
            </label>
            <input
              type='password'
              placeholder={t('ChangePassword.newPasswordPlaceholder')}
              className='border p-2 rounded w-full'
            />
            </div>
            <div className="flex flex-col gap-2">
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-gray-700"
            >
              {t('ChangePassword.confirmPasswordPlaceholder')}
            </label>
            <input
              type='password'
              placeholder={t('ChangePassword.confirmPasswordPlaceholder')}
              className='border p-2 rounded w-full'
            />
            </div>
            <div className='md:col-span-2 flex justify-end'>
              <button
                type='submit'
                className='bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600'>
                {t('ChangePassword.changePasswordButton')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
