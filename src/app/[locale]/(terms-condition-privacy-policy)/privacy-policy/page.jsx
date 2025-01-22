"use client";
import React from "react";
import { useTranslations } from "next-intl";
import TermsLayout from "../termsLayout";

const contactEmail = process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL || "contact@flahyrecovery.com";
const name = process.env.NEXT_PUBLIC_APP_OFFICER_NAME || "Jagjit Singh";
const address = process.env.NEXT_PUBLIC_APP_OFFICER_ADDRESS || "G03, Plot 3, Sector 26, Madhya Marg,  Chandigarh, India, 160101.";

const PrivacyPolicyPage = () => {
  const t = useTranslations("privacypolicyPage")

  return (
    <div>
      <TermsLayout>
        {/* <HeaderWithBackButton heading={t("heading")} /> */}
        <div className="bg-gray-50 min-h-screen">
          <div className="container mx-auto p-8 max-w-4xl bg-white rounded-lg">
            <header className="mb-8">
              <h1 className="text-4xl font-bold text-primary mb-2 pt-4">{t("heading")}</h1>
              <p className="text-gray-600 text-sm">{t("effectiveDate")}: <strong>09/01/2025</strong></p>
            </header>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">1.</span> {t('introduction.introductionTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    1.1
                  </span>
                  <p>{t('introduction.privacyPolicy')} </p>
                </div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    1.2
                  </span>
                  <p>{t('introduction.capitalizedTerms')} </p>
                </div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    1.3
                  </span>
                  <p>{t('introduction.dataPrivacy')} </p>
                </div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    1.4
                  </span>
                  <p>{t('introduction.diagnosticTool')} </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">2.</span> {t('dataWeCollect.dataWeCollectTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    2.1
                  </span>
                  <p>{t('dataWeCollect.patientTitle')} </p>
                </div>
                <ol class="list-[lower-alpha] lg:pl-12">
                  <li className="mb-5">{t('dataWeCollect.patientIdentityData')} </li>
                  <li className="mb-5">{t('dataWeCollect.patientContactData')} </li>
                  <li className="mb-5">{t('dataWeCollect.patientHealthData')} </li>
                  <li className="mb-5">{t('dataWeCollect.patientUsageData')} </li>
                </ol>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    2.2
                  </span>
                  <p>{t('dataWeCollect.partnerTitle')} </p>
                </div>
              </div>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">{t('dataWeCollect.partnerIdentityData')} </li>
                <li className="mb-5">{t('dataWeCollect.partnerContactData')} </li>
                <li className="mb-5">{t('dataWeCollect.partnerUsageData')} </li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">3.</span> {t('howWeCollectData.howWeCollectDataTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    3.1
                  </span>
                  <p>{t('howWeCollectData.title')} </p>
                </div>
                <ol class="list-[lower-alpha] lg:pl-12">
                  <li className="mb-5">{t('howWeCollectData.directInteractions')} </li>
                  <li className="mb-5">{t('howWeCollectData.informationThroughLabPartners')} </li>
                  <li className="mb-5">{t('howWeCollectData.automaticTechnologies')} </li>
                  <li className="mb-5">{t('howWeCollectData.informationAboutDevice')} </li>
                </ol>
              </div>

            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">4.</span> {t('personalDataUse.howWeUseYourPersonalDataTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    4.1
                  </span>
                  <p>{t('personalDataUse.usePersonalDataDescription')} </p>
                </div>
              </div>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    4.2
                  </span>
                  <p>{t('personalDataUse.generalPurposeIntro')} </p>
                </div>
                <ol class="list-[lower-alpha] lg:pl-12">
                  <li className="mb-5">{t('personalDataUse.purpose1')} </li>
                  <li className="mb-5">{t('personalDataUse.purpose2')} </li>
                  <li className="mb-5">{t('personalDataUse.purpose3')} </li>
                  <li className="mb-5">{t('personalDataUse.purpose4')} </li>
                  <li className="mb-5">{t('personalDataUse.purpose5')} </li>
                  <li className="mb-5">{t('personalDataUse.purpose6')} </li>
                  <li className="mb-5">{t('personalDataUse.purpose7')} </li>
                  <li className="mb-5">{t('personalDataUse.purpose8')} </li>
                  <li className="mb-5">{t('personalDataUse.purpose9')} </li>
                  <li className="mb-5">{t('personalDataUse.purpose10')} </li>
                </ol>
              </div>

            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">5.</span> {t('softwareProcessing.softwareProcessingTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    5.1
                  </span>
                  <p>{t('softwareProcessing.patientProcessingDescription')} </p>
                </div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    5.2
                  </span>
                  <p>{t('softwareProcessing.labPartnerProcessingDescription')} </p>
                </div>
                {/* <ol class="list-[lower-alpha] lg:pl-12">
                  <li className="mb-5">{t('softwareProcessing.patientProcessingDescription')} </li>
                  <li className="mb-5">{t('softwareProcessing.labPartnerProcessingDescription')} </li>
                </ol> */}
              </div>
              {/* <div>
                <ol class="list-[lower-alpha] lg:pl-12">
                  <li className="mb-5">{t('softwareProcessing.cookiesDescription')} </li>
                  <li className="mb-5">{t('softwareProcessing.cookiesIdentificationDescription')} </li>
                  <li className="mb-5">{t('softwareProcessing.thirdPartyCookiesDescription')} </li>
                </ol>
              </div> */}

            </div>
            
            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">6.</span> {t('privacyCookie.privacyCookieTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    6.1
                  </span>
                  <p>{t('privacyCookie.privacyCookieDesc1')} </p>
                </div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    6.2
                  </span>
                  <p>{t('privacyCookie.privacyCookieDesc2')} </p>
                </div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    6.3
                  </span>
                  <p>{t('privacyCookie.privacyCookieDesc3')} </p>
                </div>
                {/* <ol class="list-[lower-alpha] lg:pl-12">
                  <li className="mb-5">{t('softwareProcessing.patientProcessingDescription')} </li>
                  <li className="mb-5">{t('softwareProcessing.labPartnerProcessingDescription')} </li>
                </ol> */}
              </div>
              {/* <div>
                <ol class="list-[lower-alpha] lg:pl-12">
                  <li className="mb-5">{t('softwareProcessing.cookiesDescription')} </li>
                  <li className="mb-5">{t('softwareProcessing.cookiesIdentificationDescription')} </li>
                  <li className="mb-5">{t('softwareProcessing.thirdPartyCookiesDescription')} </li>
                </ol>
              </div> */}

            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">7.</span> {t('howWeShareData.howWeShareYourPersonalDataTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    7.1
                  </span>
                  <p>{t('howWeShareData.dataSharingDescription')} </p>
                </div>
              </div>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    7.2
                  </span>
                  <p>{t('howWeShareData.dataSharingLegalDisclosure')} </p>
                </div>
              </div>

            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">8.</span> {t('dataSecurity.dataSecurityTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    8.1
                  </span>
                  <p>{t('dataSecurity.dataSecurityDescription')} </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">9.</span> {t('dataRetention.dataRetentionTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    9.1
                  </span>
                  <p>{t('dataRetention.dataRetentionDescription1')} </p>
                </div>
              </div>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    9.2
                  </span>
                  <p>{t('dataRetention.dataRetentionDescription2')} </p>
                </div>
              </div>

            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">10.</span> {t('legalRights.legalRightsTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    10.1
                  </span>
                  <p>{t('legalRights.legalRightsDescription1')} </p>
                </div>
              </div>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    10.2
                  </span>
                  <p>{t('legalRights.legalRightsDescription2')} </p>
                </div>
              </div>

            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">11.</span> {t('crossBorderTransfer.crossBorderTransferTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    11.1
                  </span>
                  <p>{t('crossBorderTransfer.crossBorderTransferDescription')} </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">12.</span> {t('businessTransitions.businessTransitionsTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    12.1
                  </span>
                  <p>{t('businessTransitions.businessTransitionsDescription')} </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">13.</span> {t('changePrivacyPolicy.changePrivacyPolicyTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    13.1
                  </span>
                  <p>{t('changePrivacyPolicy.changePrivacyPolicyDescription1')} </p>
                </div>
              </div>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    13.2
                  </span>
                  <p>{t('changePrivacyPolicy.changePrivacyPolicyDescription2')} </p>
                </div>
              </div>

            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">14.</span> {t('grevianceOfficer.grievanceOfficerTitle')}</h3>
              <div>
                <div className="mb-5 flex gap-4">
                  <span className="">
                    14.1
                  </span>
                  <p>{t('grevianceOfficer.grievanceOfficerDescription', { contactEmail })} </p>
                </div>
              </div>
              <div>
                <div className='pl-10'>
                  <p>{t('grevianceOfficer.grievanceOfficerName')} {name}</p>
                  <p>{t('grevianceOfficer.grievanceOfficerAddress')} {address}</p>
                  <p>
                    {t('grevianceOfficer.grievanceOfficerEmail')}
                    <a href={`mailto:${contactEmail}`}>
                      <strong className="text-primary">{" "}{contactEmail}</strong>
                    </a>
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </TermsLayout>

    </div>
  );
};

export default PrivacyPolicyPage;
