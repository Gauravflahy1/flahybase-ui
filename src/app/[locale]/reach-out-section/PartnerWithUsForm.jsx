import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { countries } from '@/utils/constants';
import PrivacyAndTermsSection from './PrivacyAndTermsSection';
import { useTranslations } from 'next-intl';
import { emailPattern, isValidNumber, noSpacesRegex } from '@/utils/regex';

const PartnerWithUsForm = () => {

    const t = useTranslations("adminAddNewPatient");
    const validationT = useTranslations("landingPage.reachOut.form");

    const validationSchema = Yup.object({
        first_name: Yup.string()
            .max(50)
            .matches(noSpacesRegex, validationT("firstName.validation.invalid"))
            .required(validationT("firstName.validation.required")),
        last_name: Yup.string()
            .max(50)
            .matches(noSpacesRegex, validationT("lastName.validation.invalid"))
            .required(validationT("lastName.validation.required")),
        email: Yup.string().matches(emailPattern, validationT("email.validation.invalid")),
        contact: Yup.string()
            .matches(/^\d{10}$/, validationT("contact.validation.valid"))
            .required(validationT("contact.validation.required")),
        zipCode: Yup.string().min(6, validationT("zipCode.validation.invalid")),
        country: Yup.string(),
        company: Yup.string(),
        comments: Yup.string().max(250),
    });

    const initialValues = {
        first_name: '',
        last_name: '',
        email: '',
        contact: '',
        zipCode: '',
        country: '',
        company: '',
        comments: '',
    };

    const handleSubmit = (values) => {
        console.log('Form values:', values);
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            {({ errors, touched }) => (
                <Form className="space-y-4 reachout-form">
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{validationT("firstName.label")} <span>*</span></label>
                            <Field
                                name="first_name"
                                type="text"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 text-white border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.first_name && touched.first_name ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="first_name" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{validationT("lastName.label")} <span>*</span></label>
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
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{validationT("email.label")}</label>
                            <Field
                                name="email"
                                type="email"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.email && touched.email ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{validationT("contact.label")}<span>*</span></label>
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
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg   '>{validationT("zipCode.label")}</label>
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
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>Country</label>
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
                    <div className="gap-4">
                        <div className='text-left'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{validationT("company.label")}</label>
                            <Field
                                type="text"
                                name="company"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 text-white !focus:shadow-none py-2 border-[rgba(255,255,255,0.7)] border 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                        </div>
                    </div>
                    <div className='text-left mb-4'>
                        <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal text-lg'>{validationT("comments.label")}</label>
                        <Field
                            name="comments"
                            as="textarea"
                            className="w-full text-white bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border border-gray-300 focus:ring-2 focus:ring-teal-600 focus:outline-none"
                            rows="2"
                        />
                    </div>
                    <PrivacyAndTermsSection />
                    <button
                        type="submit"
                        className="py-2 px-5 block border border-white bg-white text-[17px] text-[#2CAEA6] font-normal rounded-md hover:bg-transparent hover:text-white"
                    >
                        {validationT("submitButton")}
                    </button>
                </Form>
            )}
        </Formik>
    );
};

export default PartnerWithUsForm;
