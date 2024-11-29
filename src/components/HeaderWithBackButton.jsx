import { patientRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

const HeaderWithBackButton = ({ heading, displayAddReport = false }) => {
  const router = useRouter();
  const t = useTranslations();
  return (
    <div className="flex align-middle items-center gap-2 bg-white p-4 rounded mb-4">
      <Image
        src="/images/back-arrow.svg"
        alt="back-arrow"
        width={40}
        height={40}
        onClick={() => router.back()}
      />
      <span>
        <h1 className="text-lg font-semibold"> {heading}</h1>
      </span>
      {displayAddReport && (
        <button
          onClick={() => router.push(patientRoutes.uploadReport)}
          className="ml-auto px-4 py-2 bg-green-600 text-white rounded"
        >
          + {t("patientModule.AddNewReport")}
        </button>
      )}
    </div>
  );
};

export default HeaderWithBackButton;
