import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { countries, gender } from '@/utils/constants';
import PrivacyAndTermsSection from './PrivacyAndTermsSection';
import { useTranslations } from 'next-intl';
import { emailPattern, isValidNumber, noSpacesRegex } from '@/utils/regex';

const PartnerWithUsForm = () => {

    const t = useTranslations("adminAddNewPatient");
    const validationT = useTranslations("adminUploadReportForm");
    const validationSchema = Yup.object({
        first_name: Yup.string()
            .max(50)
            .matches(noSpacesRegex, validationT("validation.invalid.firstName"))
            .required(validationT("validation.firstName")),
        last_name: Yup.string()
            .max(50)
            .matches(noSpacesRegex, validationT("validation.invalid.lastName"))
            .required(validationT("validation.lastName")),
        email: Yup.string().matches(emailPattern, validationT("validation.email.invalid")),
        gender: Yup.string(),
        contact: Yup.string()
            .matches(/^\d{10}$/, validationT("validation.contact.valid"))
            .required(validationT("validation.contact.required")),
        zipCode: Yup.string().min(6),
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
        gender: '',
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
            {({ setFieldValue, values, errors, touched }) => (
                <Form className="space-y-4 reachout-form">
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left mb-4'>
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
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Email Address</label>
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
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Zip Code</label>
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
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Country</label>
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
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Gender</label>
                            <Field
                                as="select"
                                name="gender"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 text-white !focus:shadow-none py-[9px] border-[rgba(255,255,255,0.7)] border ${errors.gender && touched.gender ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            >
                                <option value="">{t("form.genderOptions.default")}</option>
                                {gender.map((gendr) => {
                                    return <option key={`gender-${gendr.label}`} value={gendr.value}>
                                        {t(`form.genderOptions.${gendr.label.toLowerCase()}`)}
                                    </option>
                                })}
                            </Field>
                            <ErrorMessage name="gender" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Company</label>
                            <Field
                                type="text"
                                name="company"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 text-white !focus:shadow-none py-2 border-[rgba(255,255,255,0.7)] border 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                        </div>
                    </div>
                    <div className='text-left mb-4'>
                        <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Comments</label>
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
                        className="py-2 px-5 block border border-white bg-white text-[#2CAEA6] font-normal rounded-md hover:bg-transparent hover:text-white"
                    >
                        Submit
                    </button>
                </Form>
            )}
        </Formik>
    );
};

export default PartnerWithUsForm;
