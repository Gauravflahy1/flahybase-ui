import { publicRoutes } from "@/utils/routes";
import ClinicalUtility from "./ClinicalUtility";
import Explorereport from "./Explorereport";
import FAQ from "./FAQ";
import Overview from "./OverviewSection";

export const landingPageTabs = [
    { label: 'Overview', content: <Overview /> },
    { label: 'Clinical Utility', content: <ClinicalUtility /> },
    { label: 'Explore the Report', content: <Explorereport /> },
    { label: 'FAQ', content: <FAQ /> },
];

export const footerItems = [
    { label: 'About Us', link: publicRoutes.baseRoute },
    { label: 'Privacy Policy', link: publicRoutes.privacy },
    { label: 'Terms & Conditions', link: publicRoutes.terms },
    { label: 'Waiver', link: publicRoutes.wavier },
    { label: 'Sitemap', link: publicRoutes.sitemap }
];