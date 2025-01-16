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
    { label: 'About Us', link: '/' },
    { label: 'Waiver', link: '/waiver' },
    { label: 'Privacy Policy', link: '/privacy-policy' },
    { label: 'Terms & Conditions', link: '/terms-condition' },
    { label: 'Sitemap', link: '/' }
];