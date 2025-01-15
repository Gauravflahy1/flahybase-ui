import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import PrivacyAndTermsSection from './PrivacyAndTermsSection';
import { countries } from '@/utils/constants';
import { useTranslations } from 'next-intl';
import { noSpacesRegex } from '@/utils/regex';

const ReachOutForm = () => {
    const t = useTranslations("adminUploadReportForm");
    const validationSchema = Yup.object({
        first_name: Yup.string()
            .max(50)
            .matches(noSpacesRegex, t("validation.invalid.firstName"))
            .required(t("validation.firstName")),
        last_name: Yup.string()
            .max(50)
            .matches(noSpacesRegex, t("validation.invalid.lastName"))
            .required(t("validation.lastName")),
        email: Yup.string()
            .email(t("validation.email.invalid"))
            .required(t("validation.email.required")),
        gender: Yup.string().required(t("validation.gender")),
        contact: Yup.string()
            .matches(/^\d{10}$/, t("validation.contact.valid"))
            .required(t("validation.contact.required")),
        zipCode: Yup.string(),
        country: Yup.string(),
    });

    return (
        <Formik
            initialValues={{
                first_name: '',
                last_name: '',
                email: '',
                phone: '',
                zipCode: '',
                country: '',
                comments: '',
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
                console.log('Form data', values);
                // Add your form submission logic here
            }}
        >
            {({ errors, touched }) => (
                <Form className="space-y-4 reachout-form">
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left mb-4 mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>First Name <span>*</span></label>
                            <Field
                                name="first_name"
                                type="text"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 text-white border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.first_name && touched.first_name ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="first_name" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Last Name <span>*</span></label>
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
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Email Address<span>*</span></label>
                            <Field
                                name="email"
                                type="email"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.email && touched.email ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left mb-4'>
                             <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Phone<span>*</span></label>
                            <Field
                                name="phone"
                                type="tel"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 text-white px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.phone && touched.phone ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="phone" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Zip Code<span>*</span></label>
                            <Field
                                name="zipCode"
                                type="text"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 text-white px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.zipCode && touched.zipCode ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="zipCode" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Country<span>*</span></label>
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
                        <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Comments<span>*</span></label>
                        <Field
                            name="comments"
                            as="textarea"
                            className="w-full text-white bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none"
                            rows="2"
                        />
                    </div>
                    <PrivacyAndTermsSection />
                    <button
                        type="submit"
                        className="py-2 px-5 block border border-white bg-white text-[#2CAEA6] font-normal rounded-md hover:bg-transparent hover:text-white"
                    >
                        Submit
                    </button>
                </Form>
            )}
        </Formik>
    );
};

export default ReachOutForm;
