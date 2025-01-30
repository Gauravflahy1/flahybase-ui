import { patientRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

const HeaderWithBackButton = ({ heading, displayAddReport = false }) => {
  const router = useRouter();
  const t = useTranslations();
  return (
    <div className="bg-white flex justify-between items-center mb-4 p-2 sm:p-6 rounded-lg w-full">
      <div className="flex items-center gap-3">
        <Image
          className="cursor-pointer"
          src="/images/back-arrow.svg"
          alt="back-arrow"
          width={40}
          height={40}
          onClick={() => router.back(-1)}
        />
        <span>
          <h1 className="text-xl font-bold text-black"> {heading}</h1>
        </span>
      </div>
      {displayAddReport && (
        <div>
          <button
            onClick={() => router.push(patientRoutes.uploadReport)}
            className="bg-primary  flex items-center justify-center gap-1 px-4 py-[10px] font-semibold whitespace-nowrap w-full text-sm text-white rounded-md hover:bg-[#868686]"
          >
            <Image
              alt="flahyrecovery"
              title="flahyrecovery"
              className="w-[13px]"
              loading="lazy"
              width={13}
              height={13}
              decoding="async"
              data-nimg="1"
              src="/images/plus.svg"
            />
            {t("patientModule.AddNewReport")}
          </button>
        </div>
      )}
    </div>
  );
};

export default HeaderWithBackButton;
