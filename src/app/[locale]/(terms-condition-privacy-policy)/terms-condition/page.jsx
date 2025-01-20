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
            <div className="flex flex-col gap-5">
              {translationTermsConditionKeys.map(key => (
                <p key={`terms-and-condition-keys-${key}`}>{t(key)}</p>
              ))}
            </div>

            {/*  {sections.map(({ component: Component }, index) => (
            <SectionWrapper key={`term-and-conditions-${index}`}>
              <Component index={index + 1} />
            </SectionWrapper>
          ))} */}

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">1.</span> THE SOFTWARE</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">The Software is an application that can be used to store existing digital data or digitise
                  and store health or medical data (“Medical Data”). The Software also allows you to
                  receive FlahyRecovery reports that will be generated based on the FlahyRecovery tests
                  to indicate the immune activity within a tumour (“Reports”). </li>
                <li className="mb-5">To use the Software, you will have to complete the registration and the sign on process
                  on FlahyRecovery’s website. Flahy reserves the right to offer its users with free trials and
                  evaluation products. These Terms shall also apply for free trials or evaluation products. </li>
                <li className="mb-5">You are responsible and liable for all activities that take place on or through the Software.
                  Flahy is not liable for any unauthorised access to the Software, including but not limited
                  to hacking and security breaches. Flahy reserves, at its sole discretion, the right to revoke
                  your use of the Software if it is of the opinion that the Software is being used by an
                  unauthorised party or in an unauthorised manner.  </li>
              </ol>
            </div>
            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">2.</span> REPORTS</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">The Software allows you to receive Reports and you shall have sole ownership over the
                  Reports generated through the Software. </li>
                <li className="mb-5">The Report is intended solely for informational purposes and shall not be construed as a
                  medical certificate, medical laboratory report, or diagnostic report. This Report is not a
                  substitute for professional medical advice, and a qualified healthcare professional should
                  be consulted for comprehensive evaluation.</li>
                <li className="mb-5">You grant Flahy a non-exclusive, worldwide, perpetual, irrevocable, transferable,
                  sublicensable, and royalty-free licence to (i) use, analyse, publish, display, store, host,
                  communicate, distribute, make available, modify, adapt, translate, and create derivative
                  works of the Medical Data for the purpose of providing Reports and other services as
                  agreed between the parties from time to time; and (ii) use Medical Data for analytics,
                  development, machine learning and other business purposes.</li>
                <li className="mb-5">The Software allows you to download Reports only in formats specified by Flahy. </li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">3.</span> YOUR RESPONSIBILITIES</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">If you are an individual, you represent and warrant that: </li>
                <ol class="list-[lower-roman] lg:pl-8">
                  <li className="mb-5">you have consented to processing your personal data;</li>
                  <li className="mb-5">you are solely responsible for all activities that occur on or through the Software;
                    and </li>
                  <li className="mb-5">you are solely responsible for the accuracy, correctness and completeness of the
                    Medical Data that you provide to us. </li>
                </ol>
                <li className="mb-5">If you are a Lab Partner, you represent and warrant that:</li>
                <ol class="list-[lower-roman] lg:pl-8">
                  <li className="mb-5">you own and have obtained all necessary permissions and consents under
                    applicable laws, including data protection lawsto provide and upload Medical Data
                    on the Software and to grant the licences under these Terms;</li>
                  <li className="mb-5">you are solely responsible for the accuracy, correctness and completeness of the
                    Medical Data that you provide to us;</li>
                  <li className="mb-5">you are solely responsible for all activities that occur on or through the Software; </li>
                  <li className="mb-5">the Medical Data does not and shall not violate your obligations or responsibilities
                    under other agreements; </li>
                  <li className="mb-5">the Medical Data does not and shall not violate, or infringe any applicable laws;
                    and</li>
                  <li className="mb-5">tthe Medical Data shall not misappropriate or violate any third-party rights.</li>
                </ol>
                <li className="mb-5">You shall not use the Software in any manner except as expressly permitted in these
                  Terms. Without limiting the generality of the preceding sentence, you shall not:</li>
                <ol class="list-[lower-roman] lg:pl-8">
                  <li className="mb-5">infringe any proprietary rights, including but not limited to copyrights, patents,
                    trademarks, or trade secrets, belonging to us, or any third party;</li>
                  <li className="mb-5">except as may be provided hereunder, access, use, distribute, modify, reverse
                    engineer, create any derivative works, sell, rent, use artificial intelligence or other
                    such tools, or license the Software or any portion thereof; </li>
                  <li className="mb-5">use the Software to transmit any data or send or upload any material that contains
                    viruses, Trojan horses, worms, time-bombs, cancelbots, keystroke loggers,
                    spyware, adware, or any other harmful programmes or similar computer code
                    designed to adversely affect the operation of any computer software or hardware;</li>
                  <li className="mb-5">circumvent, disable or otherwise interfere with any security related features of the
                    Software or jeopardise or prejudice the operation, quality or integrity of the
                    Software; </li>
                  <li className="mb-5">make any back-ups or archival copies of the Software or any part thereof; or</li>
                  <li className="mb-5">violate applicable laws in any manner.</li>
                </ol>
                <li className="mb-5">You shall obtain and maintain at your own expense all the necessary computer hardware,
                  software, modems, connections to the Internet, and other items required for the access
                  to and use of the Software</li>
                <li className="mb-5">You agree to upgrade your hardware and systems for smooth access of the Software as
                  and when required in order to be compatible with the upgraded version of the Software,
                  if any.</li>
                <li className="mb-5">You shall cooperate with Flahy in developing and sharing testimonials, anonymous case
                  studies, marketing materials, return-on-investment calculations, and measurement
                  criteria for the value, benefits, and cost savings derived from the Software. You agree to
                  make available all such content to Flahy as mutually agreed between you and Flahy in
                  writing.</li>
                <li className="mb-5">Flahy may request you to submit suggestions and other feedback, including bug reports,
                  relating to the Software from time to time (“Feedback”). You grant Flahy the right to
                  freely use, copy, disclose, create derivative works on, publish, display, distribute, and
                  exploit the Feedback without any payment of royalty, acknowledgement, prior consent,
                  or any other form of restriction arising out of your intellectual property rights.</li>
                <li className="mb-5">You shall extend full cooperation, at your cost, to Flahy in its defence of any proceedings
                  that may be initiated against it due to a breach of your obligations or covenants under
                  these Terms. </li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">4.</span> INTELLECTUAL PROPERTY</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">All rights, title, and interest in and to the Software, including all intellectual property
                  rights arising out of the Software, are owned by or otherwise licensed to Flahy. Subject
                  to your compliance with these Terms, Flahy grants you a non-exclusive, non-transferable,
                  non-sublicensable, royalty-free, revocable, and limited licence to use the Software in
                  accordance with its features.</li>
                <li className="mb-5">Except as stated in these Terms, nothing in these Terms should be construed as
                  conferring any right in or license to Flahy ’s or any third party’s intellectual property
                  rights.</li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">5.</span> CONSIDERATION</h3>
              <p>If you are an individual, in consideration of accessing and using the Software, you acknowledge
                and consent to the processing of your personal data as part of this exchange.</p>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">6.</span> TERM AND TERMINATION</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">These Terms shall remain in effect (i) unless terminated in accordance with the terms
                  hereunder; or (ii) if you are a Lab Partner, until the expiry or the termination of the
                  Agreement. </li>
                <li className="mb-5">Termination for Convenience: Flahy may terminate these Terms at any time by providing
                  a prior written notice of 30 (Thirty) days to you.</li>
                <li className="mb-5">Termination for Cause: Without prejudice to any of its rights or remedies, Flahy may at
                  any time terminate these Terms with immediate effect by giving written notice to the
                  other party if (i) you commit a breach of any provision of these Terms and (if such breach
                  is remediable) fails to remedy that breach within 30 (Thirty) days after being notified in
                  writing to do so; or (ii) you are dissolved, wound-up, surrenders its charter documents,
                  files a petition for bankruptcy, makes a proposal to its creditors, or has a receiving order
                  made against it.</li>
                <li className="mb-5">Upon termination of these terms and conditions:</li>
                <ol class="list-[lower-roman] lg:pl-8">
                  <li className="mb-5">you shall not be permitted to use the Software, and you agree to provide
                    reasonable assistance to Flahy and its personnel for disconnecting the Software
                    from your company systems; and</li>
                  <li className="mb-5">these Terms shall terminate, except for those clauses that expressly or are
                    intended to survive termination or expiry. </li>
                </ol>
              </ol>
            </div>


            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">7.</span> DISCLAIMERS AND WARRANTIES</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">You agree that your use of the Software is at your sole risk. </li>
                <li className="mb-5">Flahy does not recommend, endorse, or make any representation about the efficacy,
                  appropriateness or suitability of any Medical Data that is uploaded on the Software and
                  disclaims all liabilities or warranties arising out of or in connection with any Medical Data.</li>
                <li className="mb-5">Flahy does not warrant or represent that the Software will be compatible with any thirdparty hardware or software. It shall be your responsibility to ensure compatibility of the
                  Software prior to the use.</li>
                <li className="mb-5">To the fullest extent permissible under applicable law, Flahy expressly disclaims all
                  warranties of any kind, express or implied, arising out of the Software, including
                  warranties of merchantability, fitness for a particular purpose, satisfactory quality,
                  accuracy, title and non-infringement, compatibility, applicability, usability,
                  appropriateness, and any warranty that may arise out of the course of performance,
                  course of dealing, or usage of trade. </li>
                <li className="mb-5">You hereby accept full responsibility for any consequences that may arise from your use
                  of the Software, and expressly agree and acknowledge that Flahy shall have no liability
                  with respect to the Software.</li>
                <li className="mb-5">To the fullest extent permissible by law, Flahy disclaims all liability to you for any loss or
                damage arising out of or due to: </li>
                <ol class="list-[lower-roman] lg:pl-8">
                  <li className="mb-5">your use of, inability to use, or availability or unavailability of the Software or any
                  part thereof;</li>
                  <li className="mb-5">the Software being infected with any malicious code or viruses; or </li>
                  <li className="mb-5">the failure of the Software to remain operational for any period of time. </li>
                </ol>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">8.</span> INDEMNITY</h3>
              <p>You shall, at your own expense, indemnify, defend, and hold harmless Flahy, its affiliates, and
their respective members, personnel, directors, employees, customers, vendors, and subcontractors against any and all claims, actions, liabilities, damages, losses, costs, or expenses 
6
(including but not limited to attorneys’ fees and costs) arising from or in connection with (a) a
breach by you of any of your representations, warranties or obligations under these Terms; (b)
any alleged or actual violation, misappropriation or infringement of intellectual property rights;
or (c) any fraud, negligence or wilful misconduct. </p>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">9.</span> CONSENT TO USE DATA </h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">Flahy may in accordance with its Privacy Policy use information and data pertaining to
the use of the Software for analytics, trends’ identification and other internal business
purposes to further enhance the effectiveness and efficiency of the Software.</li>
                <li className="mb-5">You hereby expressly authorise Flahy to disclose any and all information relating to you
in Flahy’s possession to any law enforcement or other government officials, if Flahy
believes it is necessary or appropriate in connection with the investigation or resolution
of possible crimes, including but not limited to your identity, information provided by
you, your banking information, and your correspondence details. You further understand
that Flahy might be directed to disclose any such information if required by any judicial
order, law, regulation or valid governmental request.</li>
                <li className="mb-5">If you are a Lab Partner, you acknowledge and warrant that you have obtained all
necessary, desirable, and adequate consents for us to process personal data in relation
to individuals</li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">10.</span> SERVICE LEVELS</h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">Scheduled Maintenance: Flahy reserves, solely at its discretion, the right to make the
                Software unavailable for access for scheduled maintenance . </li>
                <li className="mb-5">Reporting: You agree to report any unscheduled system downtime and any error, bug, or
defect in the Software to contact@flahybase.com immediately upon becoming aware or
receiving notice of such system downtime, error, bug, or defect.</li>
                <li className="mb-5">The provisions of this clause shall not apply to any performance issues (i) caused by
factors or circumstances outside of Flahy ’s reasonable control, including the conditions
detailed in 14; (ii) that result from your equipment or third party equipment, or both; (iii)
that result from cloud service providers, or their equipment or services; (iv) caused by
the termination of your access to the Software pursuant to Flahy ’s rights under these
Terms; or (v) caused by misuse of the Software, including use of the Software in breach
of these Terms, or other than in accordance with instructions that Flahy may provide
from time to time.</li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">11.</span> MODIFICATION OF SOFTWARE</h3>
              <p>Flahy reserves the right at any time to modify, suspend or discontinue, temporarily or
permanently, the Software (or any part thereof) with or without notice or cause, and you agree
to provide all reasonable assistance to Flahy in this regard. You agree and acknowledge that
Flahy shall not be liable to you or to any third party for any such modification, suspension or
discontinuation of the Software. </p>
            </div>
            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">12.</span> UPDATES</h3>
              <p>Flahy reserves the right to make any minor modifications or enhancements, or temporary
programme fixes or patches, if any, to the Software (“Updates”), and you agree to provide all
reasonable assistance to Flahy for making such Updates. You agree that the addition of major
functions or significant new features to the Software is not an Update. Flahy shall, in its sole
discretion, have the right to determine what constitutes an Update.  </p>
            </div>
            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">13.</span> CONFIDENTIALITY</h3>
              <p>You acknowledge that the Software contains Flahy and its licensors’ trade secrets and
confidential information. You agree to hold and maintain the Software in confidence, and not
to furnish any other person with a copy of the Software. You agree to use a reasonable degree
of care to protect the confidentiality of the Software. You will not remove or alter any of Flahy
’s or its licensors’ proprietary notices. Your obligations under this clause shall continue even
after these Terms have expired or been terminated. Without limiting the generality of the
foregoing, you further agree not to publish or otherwise publicly distribute the results of any
benchmark tests related to the Software that are made available to you by Flahy.  </p>
            </div>
            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">14.</span> FORCE MAJEURE</h3>
              <p>Flahy shall not be liable to you if it prevented from or delayed in performing its obligations or
from carrying on its business, by acts, events, omissions or accidents beyond its reasonable
control, including, without limitation, epidemics, pandemics, quarantines, curfews, lockdowns,
strikes, lock-outs or other industrial disputes (whether involving Flahy ’s workforce or not),
failure of a utility service or telecommunications network, act of God, fire, flood, earthquake,
storm, war, riot, civil commotion, malicious damage, compliance with any law or governmental
order, rule, regulation or direction, accident, breakdown of machinery, or default of suppliers
or sub-contractors. </p>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">15.</span> GOVERNING LAW AND DISPUTE RESOLUTION </h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">These Terms shall be governed, interpreted, and construed in accordance with the laws
of India. Subject to the dispute resolution provisions hereunder, the courts in New Delhi,
India shall have exclusive jurisdiction in connection with any dispute arising out of these
Terms.</li>
                <li className="mb-5">Any disputes or differences arising out of these Terms shall be resolved by arbitration in
accordance with the Arbitration and Conciliation Act, 1996, and rules made thereunder 
8
as amended from time to time and incorporated hereunder by reference. The arbitral
tribunal shall consist of 1 (One) arbitrator mutually appointed by the parties. The seat
and venue of arbitration shall be New Delhi, India. Each party shall bear its own costs in
relation to any dispute.</li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">16.</span> MISCELLANEOUS </h3>
              <ol class="list-[lower-alpha] lg:pl-12">
                <li className="mb-5">Modification: Flahy reserves the right at any time to modify these Terms and to add new
or additional terms or conditions related to your use of the Software. Such modifications
and additional terms and conditions will be communicated to you and, unless expressly
rejected (in which case these Terms shall terminate), will be effective immediately and
will be incorporated into these Terms. In the event, that you refuse to accept such
changes, please do not use the website or the Software, or download Reports from the
Software.</li>
                <li className="mb-5">Relationship: Nothing contained in these Terms creates any agency, partnership, or other
                form of joint enterprise between Flahy and you.</li>
                <li className="mb-5">Severability: If any clause of these Terms is determined by any court or other competent
authority to be unlawful or unenforceable, the other clauses of these Terms will continue
in effect. If any unlawful or unenforceable clause would become lawful or enforceable if
part of it were deleted, that part will be deemed to be deleted, and the rest of the clause
will continue in effect (unless that would contradict the clear intention of the clause, in
which case the entirety of the relevant clause will be deemed to be deleted).</li>
                <li className="mb-5">Assignment: You shall not assign your rights or obligations hereunder to your affiliates or
any third party without Flahy’s prior written consent. Flahy may assign its rights or
obligations to any third party without your consent or any prior notice to you.</li>
                <li className="mb-5">Third Party Rights: No third party shall have any rights to enforce any terms contained
                herein.</li>
              </ol>
            </div>

            <div className="mt-5">
              <h3 className="mb-5 font-bold text-lg"><span className="mr-3">17.</span> CONTACT US</h3>
              <p>You may contact us with any inquiry relating to these Terms or to our Software by writing to us
at contact@flahyrecovery.com. Any notice or other communication in connection with these
Terms shall be in writing in the English language and shall be sufficiently given or served, if
delivered or sent to us through email at contact@flahyrecovery.com or through post at G03,
Plot 3, Sector 26, Chandigarh, India, 160101. </p>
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
      </TermsLayout>
    </div>
  );
};

export default TermsAndConditions;
