"use client";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import React from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import fetchWrapper from "@/api/fetchWrapper";
import { toast } from "react-toastify";
import TheSoftware from "./sections/the-software";
import SectionWrapper from "../privacy-policy/sections/section-wrapper";
import Reports from "./sections/reports";
import YourResponsibility from "./sections/your-reponsibilities";
import IntellectualProperty from "./sections/flh-intellectual-property";
import Consideration from "./sections/considerations";
import TermAndTermination from "./sections/trem-and-termination";
import DisclaimersAndWarranties from "./sections/disclaimer-and-warranty";
import Indemnity from "./sections/indemnity";
import Consent from "./sections/consent";
import ServiceLevels from "./sections/service-levels";
import ModificationOfSoftware from "./sections/modification-of-software";
import Updates from "./sections/updates";
import Confidentiality from "./sections/confidentiality";
import ForceMajeure from "./sections/force-majeure";
import Governinglaws from "./sections/governing-law";
import Miscelleneous from "./sections/miscellaneous";
import ContactUs from "./sections/contact-us";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import TermsLayout from "../termsLayout";

const TermsAndConditions = () => {
  const sections = [
    { component: TheSoftware },
    { component: Reports },
    { component: YourResponsibility },
    { component: IntellectualProperty },
    { component: Consideration },
    { component: TermAndTermination },
    { component: DisclaimersAndWarranties },
    { component: Indemnity },
    { component: Consent },
    { component: ServiceLevels },
    { component: ModificationOfSoftware },
    { component: Updates },
    { component: Confidentiality },
    { component: ForceMajeure },
    { component: Governinglaws },
    { component: Miscelleneous },
    { component: ContactUs },
  ];

  const t = useTranslations("termsAndConditionPage")
  const pathname = usePathname();

  const checkDashboard = pathname.includes('/user')
  const handleAcceptConditions = async () => {
    const response = await fetchWrapper(patientApiRoutes.acceptTerms, {
      method: "POST",
    });
    if (response.errors) {
      toast.error(response.errors[0].message);
      return;
    }
    toast.success(response.message);
    setIsTermsCondition(false)
  }

  const translationTermsConditionKeys = ["description", "bindingContract", "labPartners", "consentAgreement"];

  return (
    <div className="overflow-hidden">
      {/* <div>
        <HeaderWithBackButton heading={`${t('heading')}`} />
      </div> */}
      <TermsLayout>
      <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto p-8 max-w-4xl bg-white rounded-lg">
          <div className={`${checkDashboard ? "max-h-[70vh]" : ""} overflow-auto`}>
            {/* Header Section */}
            <header className="mb-8">
              <h1 className="text-4xl font-bold text-primary mb-2 pt-4">
                {t('heading')}
              </h1>
              <p className="text-gray-600 text-sm">
                {t("lastUpdated")}: <strong>{new Date().getFullYear()}</strong>
              </p>
            </header>
          </div>
          <div className="flex flex-col gap-2">
            {translationTermsConditionKeys.map(key => (
              <p key={`terms-and-condition-keys-${key}`}>{t(key)}</p>
            ))}
          </div>

          {sections.map(({ component: Component }, index) => (
            <SectionWrapper key={`term-and-conditions-${index}`}>
              <Component index={index + 1} />
            </SectionWrapper>
          ))}

          {checkDashboard && <div className="w-[100%] pt-2 flex flex-col gap-2 items-center">
            <strong>{t("acceptTermsPrompt")}</strong>
            <div className="w-[105px]">
              <PrimaryButton onClick={handleAcceptConditions}>
                {t("acceptButton")}
              </PrimaryButton>
            </div>
          </div>}
        </div>
      </div>
      </TermsLayout>
    </div>
  );
};

export default TermsAndConditions;
