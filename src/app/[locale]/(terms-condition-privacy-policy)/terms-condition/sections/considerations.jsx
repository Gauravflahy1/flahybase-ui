import React from 'react';
import Heading from '../../privacy-policy/sections/heading';
import { useTranslations } from 'next-intl';

const Consideration = () => {
  const t = useTranslations('termsAndConditionPage.consideration');
  const title = t('title');

  return (
    <>
      <Heading title={title} />
      <p>{t('content')}</p>
    </>
  );
};

export default Consideration;
