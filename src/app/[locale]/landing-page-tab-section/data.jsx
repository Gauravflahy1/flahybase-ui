import { publicRoutes } from "@/utils/routes";
import ClinicalUtility from "./ClinicalUtility";
import Explorereport from "./Explorereport";
import FAQ from "./FAQ";
import Overview from "./OverviewSection";

export const landingPageTabs =(t)=> [
    { label: t('tabs.overview'), content: <Overview /> },
    { label: t('tabs.clinicalUtility'), content: <ClinicalUtility /> },
    { label: t('tabs.exploreReport'), content: <Explorereport /> },
    { label: t('tabs.faq'), content: <FAQ /> },
];

export const footerItems = (t) => [
    { label: t('footerLinks.aboutUs'), link: publicRoutes.baseRoute },
    // { label: t('footerLinks.waiver'), link: publicRoutes.wavier },
    { label: t('footerLinks.privacyPolicy'), link: publicRoutes.privacy },
    { label: t('footerLinks.termsConditions'), link: publicRoutes.terms },
    { label: t('footerLinks.sitemap'), link: publicRoutes.sitemap }
];