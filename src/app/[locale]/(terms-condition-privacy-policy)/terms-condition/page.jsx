"use client";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import React from "react";
import TermsAndConditionsContent from "./content";
import { useTranslations } from "next-intl";

const page = () => {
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

export default page;
