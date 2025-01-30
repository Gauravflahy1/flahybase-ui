import { useTranslations } from 'next-intl';
import TermsLayout from '../termsLayout';

const WaiverPage = () => {
  const t = useTranslations('Waiver');
  const heading = t('heading');
  const waiverDisclaimers = [
    t('disclaimer1'),
    t('disclaimer2'),
    t('disclaimer3'),
    t('disclaimer4'),
    t('disclaimer5'),
    t('disclaimer6'),
    t('disclaimer7'),
    t('disclaimer8'),
    t('disclaimer9'),
  ];

  return (
    <TermsLayout>
      <div className="bg-gray-50 w-full min-h-full">
        <div className="mx-auto p-8 max-w-4xl bg-white rounded-lg">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-primary mb-2 pt-4">{heading}</h1>
          </header>
          <div className="text-base space-y-2">
            <ul className="list-decimal pl-6 text-gray-700 space-y-2">
              {waiverDisclaimers.map((disclaimer, index) => (
                <li key={`waiver-${index}`}>{disclaimer}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </TermsLayout>
  )
}

export default WaiverPage
