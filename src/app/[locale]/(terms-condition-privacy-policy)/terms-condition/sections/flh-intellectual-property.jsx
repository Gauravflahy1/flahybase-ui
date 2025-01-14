import React from 'react';
import Heading from '../../privacy-policy/sections/heading';
import ListItem from '../../privacy-policy/sections/list-items';
import { useTranslations } from 'next-intl';

const IntellectualProperty = ({ index }) => {
    const t = useTranslations('termsAndConditionPage.intellectualProperty');

    const title = t('title');
    const content = [
        t('content1'),
        t('content2'),
    ];

    return (
        <>
                <Heading title={title}  index={index} />
            <ListItem title={title} items={content} />
        </>
    );
};

export default IntellectualProperty;
