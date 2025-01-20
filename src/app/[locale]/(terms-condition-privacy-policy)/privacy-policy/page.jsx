"use client";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import React from "react";
import SectionWrapper from "./sections/section-wrapper";
import Introduction from "./sections/introduction";
import DataWeCollect from "./sections/data-we-collect";
import HowWeCollectData from "./sections/how-we-collect-data";
import PersonalDataUse from "./sections/use-personal-data-and-purpose";
import SoftwareProcessing from "./sections/software-precessing";
import HowWeShareData from "./sections/how-we-share-personal-data";
import DataSecurity from "./sections/data-security";
import DataRetention from "./sections/data-retension";
import LegalRights from "./sections/legal-rights";
import CrossBorderTransfer from "./sections/cross-border-transfer-data";
import BusinessTransitions from "./sections/business-transition";
import ChangePrivacyPolicy from "./sections/change-policy";
import GrevianceOfficer from "./sections/greviance-officer";
import { useTranslations } from "next-intl";
import TermsLayout from "../termsLayout";

const PrivacyPolicyPage = () => {
  const t = useTranslations("privacypolicyPage")
  const currentYear = new Date().getFullYear();
  // const contactEmail = process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL || "contact@flahybase.com";
  const sections = [
    { component: Introduction },
    { component: DataWeCollect },
    { component: HowWeCollectData },
    { component: PersonalDataUse },
    { component: SoftwareProcessing },
    { component: HowWeShareData },
    { component: DataSecurity },
    { component: DataRetention },
    { component: LegalRights },
    { component: CrossBorderTransfer },
    { component: BusinessTransitions },
    { component: ChangePrivacyPolicy },
    { component: GrevianceOfficer },
  ];

  return (
    <div>
      <TermsLayout>
        {/* <HeaderWithBackButton heading={t("heading")} /> */}
        <div className="bg-gray-50 min-h-screen">
          <div className="container mx-auto p-8 max-w-4xl bg-white rounded-lg">
            <header className="mb-8">
              <h1 className="text-4xl font-bold text-primary mb-2 pt-4">{t("heading")}</h1>
              <p className="text-gray-600 text-sm">{t("effectiveDate")}: <strong>{currentYear}</strong></p>
            </header>

            {sections.map(({ component: Component }, index) => (
              <SectionWrapper key={`privacyPolicySection-${index}`}>
                <Component index={index + 1} />
              </SectionWrapper>
            ))}

            {/* <footer className="mt-8">
            <p className="text-gray-600 text-sm">
              If you have any questions or concerns, please contact us at {" "}
              <a href={`mailto:${contactEmail}`}>
                <strong className="text-primary">{contactEmail}</strong>
              </a>
            </p>
          </footer> */}
          </div>
        </div>
      </TermsLayout>

    </div>
  );
};

export default PrivacyPolicyPage;
