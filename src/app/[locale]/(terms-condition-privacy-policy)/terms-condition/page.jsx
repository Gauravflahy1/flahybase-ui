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
  return (
    <div className="overflow-hidden">
      <div>
        <HeaderWithBackButton heading={`${t('heading')}`} />
      </div>
      <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto p-8 max-w-4xl bg-white shadow-md rounded-lg">
          <div className={`${checkDashboard ? "max-h-[70vh]" : ""} overflow-auto`}>
            {/* Header Section */}
            <header className="mb-8">
              <h1 className="text-4xl font-bold text-primary mb-2">
                {t('heading')}
              </h1>
              <p className="text-gray-600 text-sm">
                Last Updated: <strong>{new Date().getFullYear()}</strong>
              </p>
            </header>
          </div>
          <div className="flex flex-col gap-2">
            <p>
              These terms and conditions (“Terms”) govern the use of FlahyRecovery, an in-vitro diagnostic tool developed and offered by FLH to process genetic information and generate a report indicating the immune activity within a tumour (“Software”). These Terms also include FLH’s privacy policy, available at [link] (“Privacy Policy”), and any other guidelines, additional terms, policies, or disclaimers made available or issued by FLH from time to time.
            </p>
            <p>
              These Terms constitute a binding and enforceable contract between FLH Technologies Private Limited (“FLH”, “we”, “our”, or “us”) and the user of the Software (“you”). You represent and warrant that you have full legal capacity and authority to agree and bind yourself to these Terms. If you are using the Software on behalf of another party (for example, a company or an organisation), you represent and warrant that you have the authority to enter into these Terms on behalf of such party and bind such party to these Terms.
            </p>
            <p>
              If you are a laboratory that we have partnered with in relation to the Software (“Lab Partner(s)”), these Terms will act as additional terms, requirements, and conditions based on which you will use the Software under the agreement executed between FLH and you (“Agreement”). Notwithstanding anything mentioned in the Terms or the Agreement, if there is a conflict between the provisions of these Terms and the provisions of the Agreement, the provisions of the Agreement will prevail.
            </p>
            <p>
              By using the Software, you agree that you have read, understood, and be bound by these Terms as amended from time to time, and that you comply with its requirements.
            </p>
          </div>

          {sections.map(({ component: Component }, index) => (
            <SectionWrapper key={`term-and-conditions-${index}`}>
              <Component />
            </SectionWrapper>
          ))}
        </div>

        {checkDashboard && <div className="w-[100%] pt-2 flex flex-col gap-2 items-center">
          <strong>By clicking Accept, you agree to the Terms and Conditions</strong>
          <div className="w-[105px]">
            <PrimaryButton onClick={handleAcceptConditions}>
              Accept
            </PrimaryButton>
          </div>
        </div>}
      </div>
    </div>
  );
};

export default TermsAndConditions;
