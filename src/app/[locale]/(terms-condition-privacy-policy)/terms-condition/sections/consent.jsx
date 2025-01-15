import React from 'react';
import Heading from '../../privacy-policy/sections/heading';
import ListItem from '../../privacy-policy/sections/list-items';
import { useTranslations } from 'next-intl';

const Consent = ({ index }) => {
  const t = useTranslations('termsAndConditionPage.consent');
  const title = t('title');
  const content = [
    t('content.analytics'),
    t('content.disclosure'),
    t('content.labPartner')
  ];

  return (
    <>
        <Heading title={title} index={index} />
      <ListItem title={title} items={content} />
    </>
  );
};

export default Consent;
