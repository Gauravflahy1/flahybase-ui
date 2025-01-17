import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import PrivacyAndTermsSection from './PrivacyAndTermsSection';
import { countries } from '@/utils/constants';
import { useTranslations } from 'next-intl';
import { emailPattern, isValidNumber, noSpacesRegex } from '@/utils/regex';
import fetchWrapper from '@/api/fetchWrapper';
import { landingPageRoutes, patientApiRoutes } from '@/api/apiRoutes';
import { getValidPayload } from '@/utils';
import { toast } from 'react-toastify';
import CircularProgressLoader from '@/ui/loaders/CircularProgress';

const ReachOutForm = () => {
    const errorT = useTranslations("");
    const [loading, setLoading] = useState(false)
    const t = useTranslations("landingPage.reachOut.form");
    const validationSchema = Yup.object({
        first_name: Yup.string()
            .max(50)
            .matches(noSpacesRegex, t("firstName.validation.invalid"))
            .required(t("firstName.validation.required")),
        last_name: Yup.string()
            .max(50)
            .matches(noSpacesRegex, t("lastName.validation.invalid"))
            .required(t("lastName.validation.required")),
        email: Yup.string().matches(emailPattern, t("email.validation.invalid")).required(t("email.validation.required")),
        gender: Yup.string(),
        contact: Yup.string()
            .matches(/^\d{10}$/, t("contact.validation.valid"))
            .required(t("contact.validation.required")),
        zipCode: Yup.string().min(6, t("zipCode.validation.invalid")),
        country: Yup.string(),
        comments: Yup.string().max(250),
    });

    const handleSubmit = async (values) => {
        setLoading(true)
        const payload = getValidPayload(values)
        console.log('payload', payload)
        try {
            const response = await fetchWrapper(landingPageRoutes.reachOut, {
                method: "POST",
                body: JSON.stringify(payload),
            });

            if (response.errors) {
                toast.error(response.errors[0]?.message || `${errorT("error.catchError")}`);
                return;
            }
            toast.success(response.message);
        } catch (error) {
            toast.error(`${errorT("error.catchError")}`);
        } finally {
            setLoading(false)
        }
    };

    return (
        <Formik
            initialValues={{
                first_name: '',
                last_name: '',
                email: '',
                contact: '',
                zipCode: '',
                country: '',
                comments: '',
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
                handleSubmit(values)
                // Add your form submission logic here
            }}
        >
            {({ errors, touched }) => (
                <Form className="space-y-4 reachout-form">
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{t("firstName.label")} <span>*</span></label>
                            <Field
                                name="first_name"
                                type="text"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 text-white border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.first_name && touched.first_name ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="first_name" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{t("lastName.label")} <span>*</span></label>
                            <Field
                                name="last_name"
                                type="text"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 text-white px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.last_name && touched.last_name ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="last_name" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{t("email.label")} <span>*</span></label>
                            <Field
                                name="email"
                                type="email"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.email && touched.email ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{t("contact.label")}<span>*</span></label>
                            <Field
                                name="contact"
                                type="tel"
                                maxLength={10}
                                onInput={(e) => {
                                    e.target.value = e.target.value
                                        .replace(isValidNumber, "")
                                        .slice(0, 10);
                                }}
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 text-white px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.contact && touched.contact ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="contact" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{t("zipCode.label")} <span>*</span></label>
                            <Field
                                name="zipCode"
                                type="text"
                                maxLength={6}
                                onInput={(e) => {
                                    e.target.value = e.target.value
                                        .replace(isValidNumber, "")
                                        .slice(0, 6);
                                }}
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 text-white px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.zipCode && touched.zipCode ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="zipCode" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{t("country.label")} <span>*</span></label>
                            <Field
                                name="country"
                                as="select"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 text-white !focus:shadow-none py-[9px] border-[rgba(255,255,255,0.7)] border ${errors.country && touched.country ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            >
                                {countries.map((country) => {
                                    return <option className='text-[#2caea6]' key={`country-${country.label}`} value={country.value}>{country.label}</option>
                                })}

                            </Field>
                            <ErrorMessage name="country" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className='text-left mb-4'>
                        <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{t("comments.label")}</label>
                        <Field
                            name="comments"
                            as="textarea"
                            className="w-full text-white bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border border-gray-300 focus:ring-2 focus:ring-teal-600 focus:outline-none"
                            rows="2"
                        />
                    </div>
                    <PrivacyAndTermsSection />
                    {
                        loading ?
                            <CircularProgressLoader color='green' />
                            : <button
                                disabled={loading}
                                type="submit"
                                className="py-2 px-5 block border border-white text-[17px] bg-white text-[#2CAEA6] font-normal rounded-md hover:bg-transparent hover:text-white"
                            >
                                {t("submitButton")}
                            </button>}
                </Form>
            )}
        </Formik>
    );
};

export default ReachOutForm;
