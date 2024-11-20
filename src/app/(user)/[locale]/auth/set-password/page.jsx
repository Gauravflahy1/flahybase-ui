"use client";
import Image from "next/image";
import React, { useState } from "react";
import eyeClosedIcon from "@/ui/icons/eyeClosedIcon.svg";
import eyeOpenIcon from "@/ui/icons/eyeOpenIcon.svg";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
export default function SetPassword() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [cnfrmPasswordVisible, setCnfrmPasswordVisible] = useState(false);
  return (
    <div className='flex min-h-screen h-auto items-center justify-center bg-[url("/images/auth-bg.svg")] bg-cover bg-center bg-no-repeat py-3'>
      <div className="rounded-xl px-8 py-10 w-[calc(100%-30px)] max-w-[441px] text-center bg-white/30 backdrop-blur-md bg-opacity-20">
        <div className="text-center mb-6">
          <Image
            width={345}
            height={47}
            src="/images/flahybase-logo.svg"
            alt="Logo"
            className="m-auto"
          />
        </div>

        <h2 className="text-2xl font-semibold mb-3 display-style">
          Set Password
        </h2>
        <p className="text-sm text-gray-500 mb-6 ">
          Create a strong password to protect your account
        </p>

        <form className="space-y-4">
          <div className="text-left">
            <label
              htmlFor="firstName"
              className="block text-sm text-13 font-semibold text-lightBlack font-montserrat"
            >
              New Password
            </label>
            <div className="flex items-center border border-textGray rounded-md mt-1">
              <input
                type={passwordVisible ? "text" : "password"}
                placeholder="New Password"
                className="px-4 py-2 w-full rounded-l-lg focus:outline-none"
              />
              <span
                onClick={() => setPasswordVisible(!passwordVisible)}
                className="p-3 cursor-pointer border-l border-textGray"
              >
                <Image
                  src={passwordVisible ? eyeOpenIcon : eyeClosedIcon}
                  alt="Toggle Password Visibility"
                  width={18}
                  height={18}
                />
              </span>
            </div>
          </div>

          <div className="text-left pb-4">
            <label
              htmlFor="firstName"
              className="block text-sm text-13 font-semibold text-lightBlack"
            >
              Coonfirm Password
            </label>
            <div className="flex items-center border border-textGray rounded-md mt-1">
              <input
                type={cnfrmPasswordVisible ? "text" : "password"}
                placeholder="Confirm Password"
                className="px-4 py-2 w-full rounded-l-lg focus:outline-none"
              />
              <span
                onClick={() => setCnfrmPasswordVisible(!cnfrmPasswordVisible)}
                className="p-3 cursor-pointer border-l border-textGray"
              >
                <Image
                  src={cnfrmPasswordVisible ? eyeOpenIcon : eyeClosedIcon}
                  alt="Toggle Password Visibility"
                  width={18}
                  height={18}
                />
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center gap-4 mt-2 flex-wrap sm:flex-nowrap">
            <PrimaryButton className="w-full sm:min-w-[172px] bg-green-600 text-white py-2 rounded-lg">
              Save
            </PrimaryButton>

            <button className="w-full sm:min-w-[172px] h-[45.8px] bg-white whitespace-nowrap border border-primary text-primary text-base rounded-lg px-7 py-2 hover:text-white hover:bg-primary">
              Skip for Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
