"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import UserDashboard from "./user-dashboard";

export default function Dashboard() {
  const t = useTranslations("");

  return (
    <div className="m-3 p-5 bg-white rounded-lg min-h-[calc(100vh-100px)]">
      {/* <h1 className="text-xl font-semibold">
        {t("AdminSidebarOptions.dashboardTitle")}
      </h1> */}
      {/* <div className="grid sm:grid-cols-2 gap-4 mt-4"> */}
        {/* FlahyRecovery Reports Card */}
        {/* <Link
          href="/user/flahy-reports"
          className="p-6  rounded-lg flex justify-between gap-5 items-center hover:shadow-md bg-[#F9FAFC]"
        >
          <h4 className="mt-2 text-lg sm:text-xl xl:text-2xl font-semibold md:leading-7">
            {t("AdminDashboard.reportsTitle")}
          </h4>
          <div className="bg-teal-100 p-4 rounded-full w-12 h-12 sm:w-20 sm:h-20 xl:w-40 xl:h-40 flex justify-center items-center">
            <Image
              layout="fixed"
              width={88}
              height={88}
              src="/report.svg"
              alt="Report Icon"
              className="min-w-8 h-8 sm:w-[88px] sm:h-[88px]"
            />
          </div>
        </Link> */}

        {/* My Data Card */}
        {/* <Link
          href="/user/my-data"
          className="p-6  rounded-lg flex justify-between gap-5 items-center hover:shadow-md bg-[#F9FAFC]"
        >
          <h4 className="mt-2 text-lg sm:text-xl xl:text-2xl font-semibold leading-6">
            {t("patientModule.myData")}
          </h4>
          <div className="bg-yellow-100 p-4 rounded-full w-12 h-12 sm:w-20 sm:h-20 xl:w-40 xl:h-40 flex justify-center items-center">
            <Image
              layout="fixed"
              width={88}
              height={88}
              src="/myData.svg"
              alt="Data Icon"
              className="min-w-8 h-8 sm:w-[88px] sm:h-[88px]"
            />
          </div>
        </Link> */}

        {/* Upload Report Card */}
        {/* <Link
          href="/user/upload-report"
          className="p-6  rounded-lg flex justify-between gap-5 items-center hover:shadow-md bg-[#F9FAFC]"
        >
          <h4 className="mt-2 text-lg sm:text-xl xl:text-2xl font-semibold leading-6">
            {t("patientModule.uploadReport")}
          </h4>
          <div className="bg-yellow-200 p-4 rounded-full w-12 h-12 sm:w-20 sm:h-20 xl:w-40 xl:h-40 flex justify-center items-center">
            <Image
              layout="fixed"
              width={88}
              height={88}
              src="/uploadReport.svg"
              alt="Upload Icon"
              className="min-w-8 h-8 sm:w-[88px] sm:h-[88px]"
            />
          </div>
        </Link> */}

        {/* My Account Card */}
        {/* <Link
          href="/user/my-account"
          className="p-6  rounded-lg flex justify-between gap-5 items-center hover:shadow-md bg-[#F9FAFC]"
        >
          <h4 className="mt-2 text-lg sm:text-xl xl:text-2xl font-semibold leading-6">
            {t("patientModule.myAccount")}
          </h4>
          <div className="bg-purple-200 p-4 rounded-full w-12 h-12 sm:w-20 sm:h-20 xl:w-40 xl:h-40 flex justify-center items-center">
            <Image
              layout="fixed"
              width={88}
              height={88}
              src="/myAccount.svg"
              alt="Account Icon"
              className="min-w-8 h-8 sm:w-[88px] sm:h-[88px]"
            />
          </div>
        </Link> */}
      {/* </div> */}
      <UserDashboard />
    </div>
  );
}
