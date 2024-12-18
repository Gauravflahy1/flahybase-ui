import { patientApiRoutes } from '@/api/apiRoutes';
import fetchWrapper from '@/api/fetchWrapper';
import PrimaryButton from '@/ui/buttons/PrimaryButton';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'
import { toast } from 'react-toastify';

const TermsAndConditionsContent = ({ setIsTermsCondition }) => {

    const t = useTranslations("termsAndConditionPage")
    const pathname = usePathname();

    const checkDashboard = pathname.includes('/user')
    const handleAcceptConditions = async () => {
        const response = await fetchWrapper(patientApiRoutes.acceptTerms, {
            method: "POST",
        });
        if (response.errors) {
            toast.error(response.errors[0].message);
            return;
        }
        toast.success(response.message);
        setIsTermsCondition(false)
    }
    return (
        <div className="container mx-auto p-8 max-w-4xl bg-white shadow-md rounded-lg">
            <div className={`${checkDashboard ? "max-h-[70vh]" : ""} overflow-auto`}>
                {/* Header Section */}
                <header className="mb-8">
                    <h1 className="text-4xl font-bold text-primary mb-2">
                        {t('heading')}
                    </h1>
                    <p className="text-gray-600 text-sm">
                        Last Updated: <strong>{new Date().getFullYear()}</strong>
                    </p>
                </header>

                {/* Introduction Section */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                        1. Introduction
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Welcome to {" "}
                        <Link href={"/"}>
                            <strong className="text-primary">FlahyRecovery</strong>
                        </Link>
                        . By accessing or using our services, you agree to be bound by the
                        following terms and conditions. Please read them carefully.
                    </p>
                </section>

                {/* Usage Terms */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                        2. Use of Services
                    </h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>You must be at least 18 years old to use our services.</li>
                        <li>
                            Ensure that all information provided is accurate and up-to-date.
                        </li>
                        <li>Do not misuse our services for unlawful purposes.</li>
                    </ul>
                </section>

                {/* Intellectual Property */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                        3. Intellectual Property
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        All content, trademarks, and data on this website, including text,
                        graphics, logos, and software, are the intellectual property of{" "}
                        <Link href={"/"}>
                            {" "}
                            <strong className="text-primary">FlahyRecovery</strong>
                        </Link>{" "}
                        .
                    </p>
                </section>
                {/* User Responsibilities */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                        4. User Responsibilities
                    </h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>
                            You are responsible for maintaining the confidentiality of your
                            account.
                        </li>
                        <li>Do not share your login credentials with others.</li>
                        <li>Report any unauthorized use of your account immediately.</li>
                    </ul>
                </section>

                {/* Limitation of Liability */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                        5. Limitation of Liability
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        <strong>Flahy</strong> will not be held liable for any direct,
                        indirect, incidental, or consequential damages arising from the
                        use of our services.
                    </p>
                </section>

                {/* Termination */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                        6. Termination
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        We reserve the right to terminate your access to our services at
                        any time, with or without notice, if you violate these terms.
                    </p>
                </section>

                {/* Changes to Terms */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                        7. Changes to Terms
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        We may update these terms from time to time. Continued use of our
                        services implies acceptance of the revised terms.
                    </p>
                </section>

                {/* Footer Section */}
                <footer className="mt-8">
                    <p className="text-gray-600 text-sm">
                        If you have any questions, please contact us at{" "}
                        <Link
                            href={`mailto:${process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL ||
                                "contact@flahybase.com"
                                }`}
                        >
                            <strong className="text-primary">{`${process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL ||
                                "contact@flahybase.com"
                                }`}</strong>
                        </Link>{" "}
                        .
                    </p>
                </footer>
            </div>

            {checkDashboard && <div className="w-[100%] pt-2 flex flex-col gap-2 items-center">
                <strong>By clicking Accept, you agree to the Terms and Conditions</strong>
                <div className="w-[105px]">
                    <PrimaryButton onClick={handleAcceptConditions}>
                        Accept
                    </PrimaryButton>
                </div>
            </div>}
        </div>
    )
}

export default TermsAndConditionsContent