import Tabs from '@/components/shared/components/Tabs';
import React from 'react'
import Overview from './OverviewSection';
import ClinicalUtility from './ClinicalUtility';
import Explorereport from './Explorereport';
import FAQ from './FAQ';

const LandingPageTab = () => {
  const tabData = [
    { label: 'Overview', content: <Overview /> },
    { label: 'Clinical Utility', content: <ClinicalUtility /> },
    { label: 'Explore the Report', content: <Explorereport /> },
    { label: 'FAQ', content: <FAQ /> },
  ];
  return (
    <div className='tabs bg-lightGreen'>
      <Tabs tabs={tabData} isOrderText={true} />
    </div>
  )
}

export default LandingPageTab