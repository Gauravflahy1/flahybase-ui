import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import PrivacyAndTermsSection from './PrivacyAndTermsSection';
import { handleInputChange } from '@/utils/constants';
import { useTranslations } from 'next-intl';
import { emailPattern, isValidNumber, noSpacesRegex } from '@/utils/regex';
import fetchWrapper from '@/api/fetchWrapper';
import { landingPageRoutes } from '@/api/apiRoutes';
import { getValidPayload } from '@/utils';
import { toast } from 'react-toastify';
import CircularProgressLoader from '@/ui/loaders/CircularProgress';
import { countryList } from '@/utils/contries';
import { useDeviceType } from '@/hooks/useDeviceType';

const ReachOutForm = ({ onClose, reachModal }) => {
    const errorT = useTranslations("");
    const [isSmallDevice] = useDeviceType();
    const [loading, setLoading] = useState(false)
    const t = useTranslations("landingPage.reachOut.form");
    const validationSchema = Yup.object({
        first_name: Yup.string()
            .max(50)
            .matches(noSpacesRegex, t("firstName.validation.invalid"))
            .required(t("firstName.validation.required")),
        last_name: Yup.string()
            .max(50)
            .matches(noSpacesRegex, t("lastName.validation.invalid")),
        email: Yup.string().matches(emailPattern, t("email.validation.invalid")).required(t("email.validation.required")),
        gender: Yup.string(),
        contact: Yup.string()
            .matches(/^\d{10}$/, t("contact.validation.valid"))
            .required(t("contact.validation.required")),
        city: Yup.string().max(50, t("city.validation.invalid")),
        country: Yup.string(),
        message: Yup.string().max(250),
    });

    const handleSubmit = async (values, resetForm) => {
        setLoading(true)
        const payload = getValidPayload(values)
        try {
            const response = await fetchWrapper(reachModal ? landingPageRoutes.registerInterest : landingPageRoutes.userReachOut, {
                method: "POST",
                body: JSON.stringify(payload),
            });

            if (response.errors) {
                toast.error(response.errors[0]?.message || `${errorT("responses.error.catchError")}`);
                return;
            }
            resetForm()
            toast.success(response.message);
            onClose && onClose()
        } catch (error) {
            toast.error(`${errorT("responses.error.catchError")}`);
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
                city: '',
                country: '',
                message: '',
            }}
            validationSchema={validationSchema}
            onSubmit={(values, { resetForm }) => {
                handleSubmit(values, resetForm)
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
                                maxLength={50}
                                onInput={(e) => handleInputChange(e, 50)}
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 text-white border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.first_name && touched.first_name ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="first_name" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{t("lastName.label")}</label>
                            <Field
                                name="last_name"
                                type="text"
                                maxLength={50}
                                onInput={(e) => handleInputChange(e, 50)}
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 text-white px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.last_name && touched.last_name ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="last_name" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)]  font-normal text-lg'>{t("email.label")} <span>*</span></label>
                            <Field
                                name="email"
                                type="email"
                                className={`text-white w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.email && touched.email ? 'border-red-500' : 'border-gray-300'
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
                                onInput={(e) => handleInputChange(e, 50, isValidNumber)}
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 text-white px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.contact && touched.contact ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="contact" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{t("city.label")}</label>
                            <Field
                                name="city"
                                type="text"
                                maxLength={50}
                                onInput={(e) => handleInputChange(e, 50)}
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 text-white px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.city && touched.city ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="city" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{t("country.label")}</label>
                            <Field
                                name="country"
                                as="select"
                                className={`antialiased appearance-none w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 max-h-[41px] text-white !focus:shadow-none pt-[9px] pb-[7px] border-[rgba(255,255,255,0.7)] border ${errors.country && touched.country ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            >
                                {countryList.map((country) => {
                                    return <option className='text-[#2caea6]' key={`country-${country.name}`} value={country.name}>{country.name}</option>
                                })}

                            </Field>
                            <ErrorMessage name="country" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className='text-left mb-4'>
                        <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{t("message.label")}</label>
                        <Field
                            name="message"
                            as="textarea"
                            maxLength={250}
                            onInput={(e) => handleInputChange(e, 250)}
                            className="w-full text-white bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border border-gray-300 focus:ring-2 focus:ring-teal-600 focus:outline-none"
                            rows={isSmallDevice ? "1" : "2"}
                        />
                    </div>
                    <PrivacyAndTermsSection />
                    <button
                        disabled={loading}
                        type="submit"
                        className={`min-w-[120px] py-2 px-5 block border border-white text-[17px] bg-white text-[#2CAEA6] font-normal rounded-md hover:bg-transparent ${loading ? '' : "hover:text-white"}`}
                    >
                        {
                            loading ?
                                <CircularProgressLoader color='white' />
                                : `${t("submitButton")}`}
                    </button>
                </Form>
            )}
        </Formik>
    );
};

export default ReachOutForm;
