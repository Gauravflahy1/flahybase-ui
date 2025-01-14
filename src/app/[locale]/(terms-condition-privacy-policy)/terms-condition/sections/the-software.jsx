import React from 'react';
import Heading from '../../privacy-policy/sections/heading';
import ListItem from '../../privacy-policy/sections/list-items';
import { useTranslations } from 'next-intl';

const TheSoftware = ({index}) => {
  const t = useTranslations('termsAndConditionPage.theSoftware');

  const title = t('title');
  const content = [
    t('description1'),
    t('description2'),
    t('description3')
  ];

  return (
    <div className='pt-4'>
         <Heading title={title}  index={index}/>
      <ListItem title={title} items={content} />
    </div>
  );
};

export default TheSoftware;
