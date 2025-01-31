"use client";
import React, { useEffect } from "react";
import { useTranslations } from "next-intl";
import { useParams, usePathname, useRouter } from "next/navigation";
import fetchWrapper from "@/api/fetchWrapper";
import { toast } from "react-toastify";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import TermsLayout from "../termsLayout";
import { patientApiRoutes } from "@/api/apiRoutes";
import Link from "next/link";
import { publicRoutes } from "@/utils/routes";
import { appUrl, contactEmail } from "@/utils/constants";


const TermsAndConditions = ({ setIsTermsCondition }) => {
  const router = useRouter();
  const pathname = usePathname();

  const t = useTranslations("termsAndConditionPage")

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
    window.location.reload();
    setIsTermsCondition(false)
  }

  const translationTermsConditionKeys = ["bindingContract", "labPartners", "consentAgreement"];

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
          <p>
            {t.rich("description", {
              homePage: <Link key="description" className="text-primary" href={publicRoutes.baseRoute}>
                ({appUrl})
              </Link>,
            })}
          </p>

          {translationTermsConditionKeys.map(key => (
            <p key={`terms-and-condition-keys-${key}`}>{t(key)}</p>
          ))}
        </div>

        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">1.</span> {t('theSoftware.title')}</h3>
          <ol class="list-none lg:pl-8">
            <li className="flex flex-start gap-1 mb-5"><span>(a)</span>{t('theSoftware.description1')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(b)</span>{t('theSoftware.description2')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(c)</span>{t('theSoftware.description3')} </li>
          </ol>
        </div>
        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">2.</span> {t('reports.title')}</h3>
          <ol class="list-none lg:pl-8">
            <li className="flex flex-start gap-1 mb-5"><span>(a)</span>{t('reports.description1')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(b)</span>{t('reports.description2')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(c)</span>{t('reports.description3')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(d)</span>{t('reports.description4')} </li>
          </ol>
        </div>

        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">3.</span> {t('yourResponsibility.title')}</h3>
          <ol class="list-none lg:pl-8">
            <li className="flex flex-start gap-1 mb-5"><span>(a)</span>{t('yourResponsibility.introText')}</li>
            <ol class="list-none lg:pl-8">
              <li className="flex flex-start gap-1 mb-5"><span>(i)</span>{t('yourResponsibility.patientResponsibility1')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(ii)</span>{t('yourResponsibility.patientResponsibility2')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(iii)</span>{t('yourResponsibility.patientResponsibility3')}</li>
            </ol>
            <li className="flex flex-start gap-1 mb-5"><span>(b)</span>{t('yourResponsibility.labIntroText')}</li>
            <ol class="list-none lg:pl-8">
              <li className="flex flex-start gap-1 mb-5"><span>(i)</span>{t('yourResponsibility.labPartnerResponsibility1')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(ii)</span>{t('yourResponsibility.labPartnerResponsibility2')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(iii)</span>{t('yourResponsibility.labPartnerResponsibility3')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(iv)</span>{t('yourResponsibility.labPartnerResponsibility4')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(v)</span>{t('yourResponsibility.labPartnerResponsibility5')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(vi)</span>{t('yourResponsibility.labPartnerResponsibility6')}</li>
            </ol>
            <li className="flex flex-start gap-1 mb-5"><span>(c)</span>{t("yourResponsibility.softwraeIntroText")}</li>
            <ol class="list-none lg:pl-8">
              <li className="flex flex-start gap-1 mb-5"><span>(i)</span>{t('yourResponsibility.softwareProhibitedUse1')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(ii)</span>{t('yourResponsibility.softwareProhibitedUse2')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(iii)</span>{t('yourResponsibility.softwareProhibitedUse3')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(iv)</span>{t('yourResponsibility.softwareProhibitedUse4')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(v)</span>{t('yourResponsibility.softwareProhibitedUse5')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(vi)</span>{t('yourResponsibility.softwareProhibitedUse6')}</li>
            </ol>
            <li className="flex flex-start gap-1 mb-5"><span>(d)</span>{t("yourResponsibility.userObligation1")}</li>
            <li className="flex flex-start gap-1 mb-5"><span>(e)</span>{t("yourResponsibility.userObligation2")}</li>
            <li className="flex flex-start gap-1 mb-5"><span>(f)</span>{t("yourResponsibility.marketingCooperation")}</li>
            <li className="flex flex-start gap-1 mb-5"><span>(g)</span>{t("yourResponsibility.feedbackRights")}</li>
            <li className="flex flex-start gap-1 mb-5"><span>(h)</span>{t("yourResponsibility.cooperationForBreach")}</li>
          </ol>
        </div>

        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">4.</span> {t('intellectualProperty.title')}</h3>
          <ol class="list-none lg:pl-8">
            <li className="flex flex-start gap-1 mb-5"><span>(a)</span>{t("intellectualProperty.content1")}</li>
            <li className="flex flex-start gap-1 mb-5"><span>(b)</span>{t("intellectualProperty.content2")}</li>
          </ol>
        </div>

        <div className="mt-5">

          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">5.</span> {t('termAndTermination.title')}</h3>
          <ol class="list-none lg:pl-8">
           <li className="flex flex-start gap-1 mb-5"><span>(a)</span>{t('termAndTermination.content1')}</li>
           <li className="flex flex-start gap-1 mb-5"><span>(b)</span>{t('termAndTermination.content2')}</li>
           <li className="flex flex-start gap-1 mb-5"><span>(c)</span>{t('termAndTermination.content3')}</li>
           <li className="flex flex-start gap-1 mb-5"><span>(d)</span>{t('termAndTermination.content4')}</li>

            <ol class="list-none lg:pl-8">
              <li className="flex flex-start gap-1 mb-5"><span>(i)</span>{t('termAndTermination.content5')}</li>
              <li className="flex flex-start gap-1 mb-5"><span>(ii)</span>{t('termAndTermination.content6')}</li>
            </ol>
          </ol>
        </div>
        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">6.</span> {t('disclaimersAndWarranties.title')}</h3>
          <ol class="list-none lg:pl-8">
            <li className="flex flex-start gap-1 mb-5"><span>(a)</span>{t('disclaimersAndWarranties.content1')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(b)</span>{t('disclaimersAndWarranties.content2')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(c)</span>{t('disclaimersAndWarranties.content3')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(d)</span>{t('disclaimersAndWarranties.content4')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(e)</span>{t('disclaimersAndWarranties.content5')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(f)</span>{t('disclaimersAndWarranties.content6')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(g)</span>{t('disclaimersAndWarranties.content7')} </li>

            <ol class="list-none lg:pl-8">

              <li className="flex flex-start gap-1 mb-5"><span>(i)</span>{t('disclaimersAndWarranties.content8')} </li>
              <li className="flex flex-start gap-1 mb-5"><span>(ii)</span>{t('disclaimersAndWarranties.content9')} </li>
              <li className="flex flex-start gap-1 mb-5"><span>(iii)</span>{t('disclaimersAndWarranties.content10')} </li>
            </ol>
          </ol>
        </div>

        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">7.</span> {t('indemnity.title')}</h3>
          <p className="lg:pl-8">{t('indemnity.content')} </p>
        </div>

        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">8.</span> {t('consent.title')} </h3>
          <ol class="list-none lg:pl-8">
            <li className="flex flex-start gap-1 mb-5"><span>(a)</span>{t('consent.content.analytics')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(b)</span>{t('consent.content.disclosure')} </li>
            <li className="flex flex-start gap-1 mb-5"><span>(c)</span>{t('consent.content.labPartner')} </li>
          </ol>
        </div>

        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">9.</span> {t("serviceLevels.title")}</h3>
          <ol class="list-none lg:pl-8">
            <li className="flex flex-start gap-1 mb-5"><span>(a)</span>{t("serviceLevels.scheduledMaintenance")} </li>
            <li className="mb-5"><span>(b)</span>
            {t.rich("serviceLevels.reporting", {
              email: <a key="email" href={`mailto:${contactEmail}`}>
                <strong className="text-primary">{" "}{contactEmail}</strong>
              </a>,
            })}
            </li>
            <li className="flex flex-start gap-1 mb-5"><span>(c)</span>{t("serviceLevels.exemptions")} </li>
          </ol>
        </div>

        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">10.</span> {t("modificationOfSoftware.title")}</h3>
          <p className="lg:pl-8">{t("modificationOfSoftware.content")} </p>
        </div>
        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">11.</span> {t("updates.title")}</h3>
          <p className="lg:pl-8">{t("updates.content")} </p>
        </div>
        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">12.</span> {t("confidentiality.title")}</h3>
          <p className="lg:pl-8">{t("confidentiality.content")} </p>
        </div>
        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">13.</span> {t("forceMajeure.title")}</h3>
          <p className="lg:pl-8">{t("forceMajeure.content")} </p>
        </div>
        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">14.</span> {t("governingLaws.title")} </h3>
          <ol class="list-none lg:pl-8">
           <li className="flex flex-start gap-1 mb-5"><span>(a)</span>{t('governingLaws.content')} </li>
           <li className="flex flex-start gap-1 mb-5"><span>(b)</span>{t('governingLaws.paragraph')} </li>
          </ol>
        </div>

        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">15.</span> {t("miscellaneous.title")} </h3>
          <ol class="list-none lg:pl-8">
           <li className="flex flex-start gap-1 mb-5"><span>(a)</span>{t('miscellaneous.line1')} </li>
           <li className="flex flex-start gap-1 mb-5"><span>(b)</span>{t('miscellaneous.line2')} </li>
           <li className="flex flex-start gap-1 mb-5"><span>(c)</span>{t('miscellaneous.line3')} </li>
           <li className="flex flex-start gap-1 mb-5"><span>(d)</span>{t('miscellaneous.line4')} </li>
           <li className="flex flex-start gap-1 mb-5"><span>(e)</span>{t('miscellaneous.line5')} </li>
          </ol>
        </div>

        <div className="mt-5">
          <h3 className="mb-5 font-bold text-lg"><span className="mr-3">16.</span> {t("contactUs.title")}</h3>
          <p className="lg:pl-8">

            {t.rich("contactUs.message", {
              email: <a href={`mailto:${contactEmail}`}>
                <strong className="text-primary">{" "}{contactEmail}</strong>
              </a>,
            })}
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
