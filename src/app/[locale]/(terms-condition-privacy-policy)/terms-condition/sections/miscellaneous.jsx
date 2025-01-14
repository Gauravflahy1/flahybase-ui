import React from 'react';
import { useTranslations } from 'next-intl';
import Heading from '../../privacy-policy/sections/heading';

const Miscelleneous = ({ index }) => {
    const t = useTranslations('termsAndConditionPage.miscellaneous');
    const lines = ['line1', 'line2', 'line3', 'line4', 'line5'];

    return (
        <>
            <Heading title={t('title')} index={index} />
            <div className='pl-6'>
                {lines.map((line) => (
                    <p key={line}>{t(line)}</p>
                ))}
            </div>
        </>
    );
};

export default Miscelleneous;
