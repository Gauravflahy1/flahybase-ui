"use client";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import React from "react";
import Heading from "./heading";
import SectionWrapper from "./section-wrapper";
import Introduction from "./introduction";

const page = () => {
  return (
    <div>
      <div>
        <HeaderWithBackButton heading={"Privacy and policy"} />
      </div>
      <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto p-8 max-w-4xl bg-white shadow-md rounded-lg">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-primary mb-2">
              Privacy Policy
            </h1>
            <p className="text-gray-600 text-sm">
              Effective Date: <strong>{new Date().getFullYear()}</strong>
            </p>
          </header>
          <SectionWrapper>
            <Introduction />
          </SectionWrapper>

          {/* <section className="mb-8">
            <Heading title="hfjsd" />
            <p className="text-gray-700 leading-relaxed">
              At{" "}
              <a href={"/"}>
                {" "}
                <strong className="text-primary">FlahyRecovery</strong>
              </a>{" "}
              , your privacy is our priority. This Privacy Policy explains how
              we handle your personal information when you use our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              2. Information We Collect
            </h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>
                <strong>Personal Information:</strong> Name, email, phone
                number, and address.
              </li>
              <li>
                <strong>Medical Information:</strong> Health records and test
                results.
              </li>
              <li>
                <strong>Usage Data:</strong> Your interactions with our website
                and services.
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              3. How We Use Your Information
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We use your information to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Provide medical diagnostics and laboratory services.</li>
              <li>Communicate results and schedule appointments.</li>
              <li>Improve service quality and user experience.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              4. Sharing Your Information
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We do not sell your data. We may share your information with:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Authorized healthcare providers.</li>
              <li>Government or legal entities if required by law.</li>
              <li>Service providers assisting in operations.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              5. Your Rights
            </h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Access and correct your personal data.</li>
              <li>Withdraw consent for data processing (where applicable).</li>
              <li>Request data deletion (subject to obligations).</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              6. Data Security
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We use advanced security measures to safeguard your information.
              While no system is entirely secure, we are committed to
              maintaining a high standard of protection.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              7. Changes to This Policy
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We may update this Privacy Policy from time to time. Changes will
              be reflected on this page, and major updates will be communicated
              to you directly.
            </p>
          </section> */}

          <footer className="mt-8">
            <p className="text-gray-600 text-sm">
              If you have any questions or concerns, please contact us at{" "}
              <a
                href={`mailto:${process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL ||
                  "contact@flahybase.com"
                  }`}
              >
                <strong className="text-primary">{`${process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL ||
                  "contact@flahybase.com"
                  }`}</strong>
              </a>{" "}
              .
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default page;
