import React from 'react';
import Heading from '../../privacy-policy/sections/heading';
import { useTranslations } from 'next-intl';

const Indemnity = ({ index }) => {
  const t = useTranslations('termsAndConditionPage.indemnity');
  const title = t('title');

  return (
    <>
        <Heading title={title}  index={index}/>
      <p>{t('content')}</p>
    </>
  );
};

export default Indemnity;
