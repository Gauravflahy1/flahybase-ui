"use client";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import React from "react";
import TermsAndConditionsContent from "./content";
import { useTranslations } from "next-intl";

const Page = () => {
  const t = useTranslations("termsAndConditionPage")
  return (
    <div className="overflow-hidden">
      <div>
        <HeaderWithBackButton heading={`${t('heading')}`} />
      </div>
      <div className="bg-gray-50 min-h-screen">
        <TermsAndConditionsContent />
      </div>
    </div>
  );
};

export default Page;
