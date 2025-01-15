import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { countries, gender } from '@/utils/constants';
import PrivacyAndTermsSection from './PrivacyAndTermsSection';

const PartnerWithUsForm = () => {
    const validationSchema = Yup.object({
        firstName: Yup.string().required('First Name is required'),
        lastName: Yup.string().required('Last Name is required'),
        email: Yup.string().email('Invalid email address').required('Email Address is required'),
        phone: Yup.string().required('Phone is required'),
        zipCode: Yup.string().required('Zip Code is required'),
        country: Yup.string().required('Country is required'),
        gender: Yup.string().required('Gender is required'),
        company: Yup.string(),
        comments: Yup.string(),
    });

    const initialValues = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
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
                <Form className="space-y-4">
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left mb-4 mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>First Name <span>*</span></label>
                            <Field
                                name="firstName"
                                type="text"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 text-white border-r-0 px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.firstName && touched.firstName ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="firstName" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className='text-left mb-4'>
                            <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Last Name <span>*</span></label>
                            <Field
                                name="lastName"
                                type="text"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 text-white px-0 py-2 !focus:shadow-none border-[rgba(255,255,255,0.7)] border ${errors.lastName && touched.lastName ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="lastName" component="div" className="text-red-500 text-sm" />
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
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
                        <div className='text-left'>
                             <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Gender<span>*</span></label>
                            <Field
                                as="select"
                                name="gender"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 text-white !focus:shadow-none py-[9px] border-[rgba(255,255,255,0.7)] border ${errors.country && touched.country ? 'border-red-500' : 'border-gray-300'
                                } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                        >
                                {gender.map((gender) => {
                                    return <option key={`gender-${gender.label}`} value={gender.value}>{gender.label}</option>
                                })}
                            </Field>
                            {touched.gender && errors.gender && (
                                <div className="text-red-500 text-sm">{errors.gender}</div>
                            )}
                        </div>
                        <div className='text-left'>
                        <label htmlFor="" className='text-[rgba(255,255,255,0.7)] font-normal'>Company<span>*</span></label>
                            <Field
                                type="text"
                                name="company"
                                className={`w-full bg-transparent border-t-0 rounded-none border-l-0 border-r-0 px-0 text-white !focus:shadow-none py-2 border-[rgba(255,255,255,0.7)] border ${errors.country && touched.country ? 'border-red-500' : 'border-gray-300'
                                } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                         />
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

export default PartnerWithUsForm;
