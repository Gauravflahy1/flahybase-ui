import React from 'react';
import Heading from '../../privacy-policy/sections/heading';
import ListItem from '../../privacy-policy/sections/list-items';
import { useTranslations } from 'next-intl';

const Reports = () => {
    const t = useTranslations('termsAndConditionPage.reports');

    const title = t('title');
    const content = [
        t('description1'),
        t('description2'),
        t('description3'),
        t('description4'),
        t('description5'),
    ];

    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    );
};

export default Reports;
