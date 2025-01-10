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
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Field
                                type="text"
                                name="firstName"
                                placeholder="First Name *"
                                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none ${errors.firstName && touched.firstName ? 'border-red-500' : 'border-gray-300'
                                    }`}
                            />
                            <ErrorMessage name="firstName" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div>
                            <Field
                                type="text"
                                name="lastName"
                                placeholder="Last Name *"
                                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none ${errors.lastName && touched.lastName ? 'border-red-500' : 'border-gray-300'
                                    }`}
                            />
                            <ErrorMessage name="lastName" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Field
                                type="email"
                                name="email"
                                placeholder="Email Address *"
                                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none ${errors.email && touched.email ? 'border-red-500' : 'border-gray-300'
                                    }`}
                            />
                            <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div>
                            <Field
                                type="tel"
                                name="phone"
                                placeholder="Phone *"
                                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none ${errors.phone && touched.phone ? 'border-red-500' : 'border-gray-300'
                                    }`}
                            />
                            <ErrorMessage name="phone" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Field
                                type="text"
                                name="zipCode"
                                placeholder="Zip Code *"
                                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none ${errors.zipCode && touched.zipCode ? 'border-red-500' : 'border-gray-300'
                                    }`}
                            />
                            <ErrorMessage name="zipCode" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div>
                            <Field
                                as="select"
                                name="country"
                                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none ${errors.country && touched.country ? 'border-red-500' : 'border-gray-300'
                                    }`}
                            >
                                {countries.map((country) => {
                                    return <option key={`country-${country.label}`} value={country.value}>{country.label}</option>
                                })}
                            </Field>
                            <ErrorMessage name="country" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Field
                                as="select"
                                name="gender"
                                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none ${errors.country && touched.country ? 'border-red-500' : 'border-gray-300'
                                    }`}
                            >
                                {gender.map((gender) => {
                                    return <option key={`gender-${gender.label}`} value={gender.value}>{gender.label}</option>
                                })}
                            </Field>
                            {touched.gender && errors.gender && (
                                <div className="text-red-500 text-sm">{errors.gender}</div>
                            )}
                        </div>
                        <div>
                            <Field
                                type="text"
                                name="company"
                                placeholder="Company"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none"
                            />
                        </div>
                    </div>
                    <Field
                        as="textarea"
                        name="comments"
                        placeholder="Comments"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none"
                        rows="4"
                    />
                    <PrivacyAndTermsSection />
                    <button
                        type="submit"
                        className="w-full py-2 px-4 bg-teal-600 text-white font-semibold rounded-md hover:bg-teal-700"
                    >
                        Submit
                    </button>
                </Form>
            )}
        </Formik>
    );
};

export default PartnerWithUsForm;
