import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { handleInputChange } from '@/utils/constants';
import PrivacyAndTermsSection from './PrivacyAndTermsSection';
import { useTranslations } from 'next-intl';
import { emailPattern, isValidNumber, noSpacesRegex } from '@/utils/regex';
import fetchWrapper from '@/api/fetchWrapper';
import { landingPageRoutes } from '@/api/apiRoutes';
import { getValidPayload } from '@/utils';
import { toast } from 'react-toastify';
import CircularProgressLoader from '@/ui/loaders/CircularProgress';
import { countryList } from '@/utils/contries';
import { useDeviceType } from '@/hooks/useDeviceType';

const PartnerWithUsForm = () => {
    const errorT = useTranslations("");
    const [isSmallDevice] = useDeviceType();
    const [loading, setLoading] = useState(false)
    const formT = useTranslations("landingPage.reachOut.form");

    const validationSchema = Yup.object({
        first_name: Yup.string()
            .max(50)
            .matches(noSpacesRegex, formT("firstName.validation.invalid"))
            .required(formT("firstName.validation.required")),
        last_name: Yup.string()
            .max(50)
            .matches(noSpacesRegex, formT("lastName.validation.invalid")),
        email: Yup.string().matches(emailPattern, formT("email.validation.invalid")).required(formT("email.validation.required")),
        contact: Yup.string()
            .matches(/^\d{10}$/, formT("contact.validation.valid"))
            .required(formT("contact.validation.required")),
        city: Yup.string().max(50, formT("city.validation.invalid")),
        country: Yup.string(),
        company_name: Yup.string(),
        message: Yup.string().max(250),
    });

    const initialValues = {
        first_name: '',
        last_name: '',
        email: '',
        contact: '',
        city: '',
        country: '',
        company_name: '',
        message: '',
    };


    const handleSubmit = async (values, resetForm) => {
        setLoading(true)
        const payload = getValidPayload(values)
        try {
            const response = await fetchWrapper(landingPageRoutes.partnerReachOut, {
                method: "POST",
                body: JSON.stringify(payload),
            });

            if (response.errors) {
                toast.error(response.errors[0]?.message || `${errorT("responses.error.catchError")}`);
                return;
            }
            resetForm()
            toast.success(response.message);
        } catch (error) {
            toast.error(`${errorT("responses.error.catchError")}`);
        } finally {
            setLoading(false)
        }
    };
    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values, { resetForm }) => {
                handleSubmit(values, resetForm)
            }}
        >
            {({ errors, touched }) => (
                <Form className="space-y-4 reachout-form">
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{formT("firstName.label")} <span>*</span></label>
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
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{formT("lastName.label")}</label>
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
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{formT("email.label")} <span>*</span></label>
                            <Field
                                name="email"
                                type="email"
                                className={`text-white w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.email && touched.email ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{formT("contact.label")}<span>*</span></label>
                            <Field
                                name="contact"
                                type="tel"
                                maxLength={10}
                                onInput={(e) => handleInputChange(e, 10, isValidNumber)}
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 text-white px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.contact && touched.contact ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="contact" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg   '>{formT("city.label")}</label>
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
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{formT("country.label")}</label>
                            <Field
                                name="country"
                                as="select"
                                className={`antialiased appearance-none w-full bg-transparent border-t-0 rounded-none max-h-[41px] border-l-0 border-r-0 px-0 text-white !focus:shadow-none pt-[9px] pb-[7px] border-[rgba(255,255,255,0.7)] border ${errors.country && touched.country ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            >
                                {countryList.map((country) => {
                                    return <option className='text-[#2caea6]' key={`country-${country.name}`} value={country.name}>{country.name}</option>
                                })}

                            </Field>
                            <ErrorMessage name="country" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className='grid grid-cols-1 gap-4'>
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{formT("company.label")}</label>
                            <Field
                                type="text"
                                name="company_name"
                                maxLength={50}
                                onInput={(e) => handleInputChange(e, 50)}
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 text-white !focus:shadow-none py-2 border-[rgba(255,255,255,0.7)] border 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                        </div>
                    </div>
                    <div className='text-left gap-4'>
                        <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg mt-4'>{formT("message.label")}</label>
                        <Field
                            name="message"
                            as="textarea"
                            maxLength={250}
                            onInput={(e) => handleInputChange(e, 250)}
                            className="w-full text-white bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border border-gray-300 focus:ring-2 focus:ring-teal-600 focus:outline-none"
                            rows={isSmallDevice ? "1": "2" }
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
                                : `${formT("submitButton")}`}
                    </button>
                </Form>
            )}
        </Formik>
    );
};

export default PartnerWithUsForm;
