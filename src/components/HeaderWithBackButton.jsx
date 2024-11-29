import { patientRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

const HeaderWithBackButton = ({ heading, displayAddReport = false }) => {
  const router = useRouter();
  const t = useTranslations();
  return (
    <div className="bg-white flex justify-between items-center mb-4 p-2 sm:p-7 rounded-lg">
      <div className="flex items-center gap-3">
        <Image
          className="cursor-pointer"
          src="/images/back-arrow.svg"
          alt="back-arrow"
          width={40}
          height={40}
          onClick={() => router.back()}
        />
        <span>
          <h1 className="text-lg font-semibold"> {heading}</h1>
        </span>
      </div>
      {displayAddReport && (
        <div>
          <button
            onClick={() => router.push(patientRoutes.uploadReport)}
            className="bg-primary  flex items-center justify-center gap-1 px-4 py-[10px] font-semibold whitespace-nowrap w-full text-sm text-white rounded-md hover:bg-darkGreen"
          >
            <img
              alt="FashyBase"
              title="FashyBase"
              class="w-[13px]"
              loading="lazy"
              width="13"
              height="13"
              decoding="async"
              data-nimg="1"
              src="/images/plus.svg"
              // style="color: transparent;"
            ></img>
            {t("patientModule.AddNewReport")}
          </button>
        </div>
      )}
    </div>
  );
};

export default HeaderWithBackButton;
