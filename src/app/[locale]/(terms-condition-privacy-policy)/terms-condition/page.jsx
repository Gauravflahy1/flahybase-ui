"use client";
import React from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import fetchWrapper from "@/api/fetchWrapper";
import { toast } from "react-toastify";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import TermsLayout from "../termsLayout";
import { patientApiRoutes } from "@/api/apiRoutes";
const contactEmail = process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL || "contact@flahyrecovery.com";

const TermsAndConditions = ({ setIsTermsCondition }) => {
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

  const termsContent = (
    <div className="bg-gray-50 min-h-screen">
          <div className="container mx-auto p-8 max-w-4xl bg-white rounded-lg terms-and-privacy-page">
            <div className={`${checkDashboard ? "max-h-[70vh]" : ""} overflow-auto`}>
              {/* Header Section */}
              <header className="mb-8">
                <h1 className="text-4xl font-bold text-primary mb-2 pt-4">
                  {t('heading')}
                </h1>
                <p className="text-gray-600 text-sm">
                  {t("lastUpdated")}: <strong>22/01/2025</strong>
                </p>
              </header>
            </div>
            <div className="flex flex-col gap-5">
              {translationTermsConditionKeys.map(key => (
                <p key={`terms-and-condition-keys-${key}`}>{t(key)}</p>
              ))}
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">1.</span> {t('theSoftware.title')}</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">{t('theSoftware.description1')} </li>
                <li className="mb-5">{t('theSoftware.description2')} </li>
                <li className="mb-5">{t('theSoftware.description3')} </li>
              </ol>
            </div>
            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">2.</span> {t('reports.title')}</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">{t('reports.description1')} </li>
                <li className="mb-5">{t('reports.description2')} </li>
                <li className="mb-5">{t('reports.description3')} </li>
                <li className="mb-5">{t('reports.description4')} </li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">3.</span> {t('yourResponsibility.title')}</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">{t('yourResponsibility.introText')}</li>
                <ol class="list-[lower-roman] lg:pl-8">

                  <li className="mb-5">{t('yourResponsibility.patientResponsibility1')}</li>
                  <li className="mb-5">{t('yourResponsibility.patientResponsibility2')}</li>
                  <li className="mb-5">{t('yourResponsibility.patientResponsibility3')}</li>

                </ol>
                <li className="mb-5">{t('yourResponsibility.labIntroText')}</li>
                <ol class="list-[lower-roman] lg:pl-8">
                  <li className="mb-5">{t('yourResponsibility.labPartnerResponsibility1')}</li>
                  <li className="mb-5">{t('yourResponsibility.labPartnerResponsibility2')}</li>
                  <li className="mb-5">{t('yourResponsibility.labPartnerResponsibility3')}</li>
                  <li className="mb-5">{t('yourResponsibility.labPartnerResponsibility4')}</li>
                  <li className="mb-5">{t('yourResponsibility.labPartnerResponsibility5')}</li>
                  <li className="mb-5">{t('yourResponsibility.labPartnerResponsibility6')}</li>
                </ol>
                <li className="mb-5">{t("yourResponsibility.softwraeIntroText")}</li>
                <ol class="list-[lower-roman] lg:pl-8">
                  <li className="mb-5">{t('yourResponsibility.softwareProhibitedUse1')}</li>
                  <li className="mb-5">{t('yourResponsibility.softwareProhibitedUse2')}</li>
                  <li className="mb-5">{t('yourResponsibility.softwareProhibitedUse3')}</li>
                  <li className="mb-5">{t('yourResponsibility.softwareProhibitedUse4')}</li>
                  <li className="mb-5">{t('yourResponsibility.softwareProhibitedUse5')}</li>
                  <li className="mb-5">{t('yourResponsibility.softwareProhibitedUse6')}</li>
                </ol>
                <li className="mb-5">{t("yourResponsibility.userObligation1")}</li>
                <li className="mb-5">{t("yourResponsibility.userObligation2")}</li>
                <li className="mb-5">{t("yourResponsibility.marketingCooperation")}</li>
                <li className="mb-5">{t("yourResponsibility.feedbackRights")}</li>
                <li className="mb-5">{t("yourResponsibility.cooperationForBreach")}</li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">4.</span> {t('intellectualProperty.title')}</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
              <li className="mb-5">{t("intellectualProperty.content1")}</li>
              <li className="mb-5">{t("intellectualProperty.content2")}</li>
              </ol>
            </div>

            <div className="mt-5">
            
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">5.</span> {t('termAndTermination.title')}</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
              <li className="mb-5">{t('termAndTermination.content1')}</li>
              <li className="mb-5">{t('termAndTermination.content2')}</li>
              <li className="mb-5">{t('termAndTermination.content3')}</li>
              <li className="mb-5">{t('termAndTermination.content4')}</li>
              
                <ol class="list-[lower-roman] lg:pl-8">
                <li className="mb-5">{t('termAndTermination.content5')}</li>
                <li className="mb-5">{t('termAndTermination.content6')}</li>
                </ol>
              </ol>
            </div>
            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">6.</span> {t('disclaimersAndWarranties.title')}</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">{t('disclaimersAndWarranties.content1')} </li>
                <li className="mb-5">{t('disclaimersAndWarranties.content2')} </li>
                <li className="mb-5">{t('disclaimersAndWarranties.content3')} </li>
                <li className="mb-5">{t('disclaimersAndWarranties.content4')} </li>
                <li className="mb-5">{t('disclaimersAndWarranties.content5')} </li>
                <li className="mb-5">{t('disclaimersAndWarranties.content6')} </li>
                <li className="mb-5">{t('disclaimersAndWarranties.content7')} </li>
                
                <ol class="list-[lower-roman] lg:pl-8">
                  
                <li className="mb-5">{t('disclaimersAndWarranties.content8')} </li>
                <li className="mb-5">{t('disclaimersAndWarranties.content9')} </li>
                <li className="mb-5">{t('disclaimersAndWarranties.content10')} </li>
                </ol>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">7.</span> {t('indemnity.title')}</h3>
              <p>{t('indemnity.content')} </p>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">8.</span> {t('consent.title')} </h3>
              <ol class="list-[lower-alpha] lg:pl-12">
              <li className="mb-5">{t('consent.content.analytics')} </li>
                <li className="mb-5">{t('consent.content.disclosure')} </li>
                <li className="mb-5">{t('consent.content.labPartner')} </li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">9.</span> {t("serviceLevels.title")}</h3>
              <ol class="list-[lower-alpha] lg:pl-12">             
              <li className="mb-5">{t("serviceLevels.scheduledMaintenance")} </li>
              {t.rich("serviceLevels.reporting", {
                  email: <a href={`mailto:${contactEmail}`}>
                  <strong className="text-primary">{" "}{contactEmail}</strong>
                </a>,
                })}
              {/* <li className="mb-5">{t("serviceLevels.reporting")} </li> */}
              <li className="mb-5">{t("serviceLevels.exemptions")} </li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">10.</span> {t("modificationOfSoftware.title")}</h3>
              <p>{t("modificationOfSoftware.content")} </p>
            </div>
            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">11.</span> {t("updates.title")}</h3>
              <p>{t("updates.content")} </p>
            </div>
            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">12.</span> {t("confidentiality.title")}</h3>
              <p>{t("confidentiality.content")} </p>
            </div>
            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">13.</span> {t("forceMajeure.title")}</h3>
              <p>{t("forceMajeure.content")} </p>
            </div>
            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">14.</span> {t("governingLaws.title")} </h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">{t('governingLaws.content')} </li>
                <li className="mb-5">{t('governingLaws.paragraph')} </li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">15.</span> {t("miscellaneous.title")} </h3>
              <ol class="list-[lower-alpha] lg:pl-12">
              <li className="mb-5">{t('miscellaneous.line1')} </li>
              <li className="mb-5">{t('miscellaneous.line2')} </li>
              <li className="mb-5">{t('miscellaneous.line3')} </li>
              <li className="mb-5">{t('miscellaneous.line4')} </li>
              <li className="mb-5">{t('miscellaneous.line5')} </li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">16.</span> {t("contactUs.title")}</h3>
              <p>

              {t.rich("contactUs.message", {
                  email: <a href={`mailto:${contactEmail}`}>
                  <strong className="text-primary">{" "}{contactEmail}</strong>
                </a>,
                })}
              {/* {t('contactUs.message', { email: contactEmail })} */}
              </p>
            </div>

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
  )

  return (
    <div className="overflow-hidden">
      {checkDashboard ? termsContent : <TermsLayout>{termsContent}</TermsLayout>}
    </div>
  );
};

export default TermsAndConditions;
