"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Dashboard() {
  const t = useTranslations("Blog");

  return (
    <div className="p-8">
      <h1 className="text-lg font-semibold">Dashboard</h1>
      <div className="grid grid-cols-2 gap-4 mt-4">
        {/* FlahyRecovery Reports Card */}
        <Link
          href="/user/flahy-reports"
          className="p-6 border rounded-lg shadow hover:shadow-md"
        >
          <div className="flex flex-col items-center">
            <div className="bg-teal-100 p-4 rounded-full">
              <Image
                layout="fixed"
                width={10}
                height={10}
                src="/report.svg"
                alt="Report Icon"
                className="w-12 h-12"
              />
            </div>
            <p className="mt-2 text-lg font-medium text-center">
              FlahyRecovery Reports
            </p>
          </div>
        </Link>

        {/* My Data Card */}
        <Link
          href="/user/my-data"
          className="p-6 border rounded-lg shadow hover:shadow-md"
        >
          <div className="flex flex-col items-center">
            <div className="bg-yellow-100 p-4 rounded-full">
              <Image
                layout="fixed"
                width={10}
                height={10}
                src="/myData.svg"
                alt="Data Icon"
                className="w-12 h-12"
              />
            </div>
            <p className="mt-2 text-lg font-medium text-center">My Data</p>
          </div>
        </Link>

        {/* Upload Report Card */}
        <Link
          href="/user/upload-report"
          className="p-6 border rounded-lg shadow hover:shadow-md"
        >
          <div className="flex flex-col items-center">
            <div className="bg-yellow-200 p-4 rounded-full">
              <Image
                layout="fixed"
                width={10}
                height={10}
                src="/uploadReport.svg"
                alt="Upload Icon"
                className="w-12 h-12"
              />
            </div>
            <p className="mt-2 text-lg font-medium text-center">
              Upload Report
            </p>
          </div>
        </Link>

        {/* My Account Card */}
        <Link
          href="/user/my-account"
          className="p-6 border rounded-lg shadow hover:shadow-md"
        >
          <div className="flex flex-col items-center">
            <div className="bg-purple-200 p-4 rounded-full">
              <Image
                layout="fixed"
                width={10}
                height={10}
                src="/myAccount.svg"
                alt="Account Icon"
                className="w-12 h-12"
              />
            </div>
            <p className="mt-2 text-lg font-medium text-center">My Account</p>
          </div>
        </Link>
      </div>
      <h1>{t("title")}</h1>
      <p>{t("description")}</p>
    </div>
  );
}
