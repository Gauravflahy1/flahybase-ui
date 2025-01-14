import React from 'react';
import Heading from '../../privacy-policy/sections/heading';
import ListItem from '../../privacy-policy/sections/list-items';
import { useTranslations } from 'next-intl';

const TermAndTermination = ({ index }) => {
  const t = useTranslations('termsAndConditionPage.termAndTermination');
  const title = t('title');
  const content = [
    t('content1'),
    t('content2'),
    t('content3'),
    t('content4'),
    t('content5'),
    t('content6'),
  ];

  return (
    <>
        <Heading title={title} index={index} />
      <ListItem title={title} items={content} />
    </>
  );
};

export default TermAndTermination;
