import React from 'react';
import Heading from '../../privacy-policy/sections/heading';
import ListItem from '../../privacy-policy/sections/list-items';
import { useTranslations } from 'next-intl';

const YourResponsibility = ({ index }) => {
  const t = useTranslations('termsAndConditionPage.yourResponsibility');

  const title = t('title');
  const content = [
    t('patientResponsibility1'),
    t('patientResponsibility2'),
    t('patientResponsibility3'),
    t('labPartnerResponsibility1'),
    t('labPartnerResponsibility2'),
    t('labPartnerResponsibility3'),
    t('labPartnerResponsibility4'),
    t('labPartnerResponsibility5'),
    t('labPartnerResponsibility6'),
    t('softwareProhibitedUse1'),
    t('softwareProhibitedUse2'),
    t('softwareProhibitedUse3'),
    t('softwareProhibitedUse4'),
    t('softwareProhibitedUse5'),
    t('softwareProhibitedUse6'),
    t('userObligation1'),
    t('userObligation2'),
    t('marketingCooperation'),
    t('feedbackRights'),
    t('cooperationForBreach'),
  ];

  return (
    <>
        <Heading title={title}  index={index}/>
      <p>{t('introText')}</p>
      <ListItem title={title} items={content} />
    </>
  );
};

export default YourResponsibility;
