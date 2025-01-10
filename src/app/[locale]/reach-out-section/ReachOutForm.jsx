import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import PrivacyAndTermsSection from './PrivacyAndTermsSection';
import { countries } from '@/utils/constants';

const ReachOutForm = () => {
    const validationSchema = Yup.object({
        firstName: Yup.string().required('First Name is required'),
        lastName: Yup.string().required('Last Name is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
        phone: Yup.string().required('Phone is required'),
        zipCode: Yup.string().required('Zip Code is required'),
        country: Yup.string().required('Country is required'),
    });

    return (
        <Formik
            initialValues={{
                firstName: '',
                lastName: '',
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
                <Form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Field
                                name="firstName"
                                type="text"
                                placeholder="First Name *"
                                className={`w-full px-4 py-2 border ${errors.firstName && touched.firstName ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="firstName" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div>
                            <Field
                                name="lastName"
                                type="text"
                                placeholder="Last Name *"
                                className={`w-full px-4 py-2 border ${errors.lastName && touched.lastName ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="lastName" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Field
                                name="email"
                                type="email"
                                placeholder="Email Address *"
                                className={`w-full px-4 py-2 border ${errors.email && touched.email ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div>
                            <Field
                                name="phone"
                                type="tel"
                                placeholder="Phone *"
                                className={`w-full px-4 py-2 border ${errors.phone && touched.phone ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="phone" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Field
                                name="zipCode"
                                type="text"
                                placeholder="Zip Code *"
                                className={`w-full px-4 py-2 border ${errors.zipCode && touched.zipCode ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            />
                            <ErrorMessage name="zipCode" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div>
                            <Field
                                name="country"
                                as="select"
                                className={`w-full px-4 py-2 border ${errors.country && touched.country ? 'border-red-500' : 'border-gray-300'
                                    } rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none`}
                            >
                                {countries.map((country) => {
                                    return <option key={`country-${country.label}`} value={country.value}>{country.label}</option>
                                })}

                            </Field>
                            <ErrorMessage name="country" component="div" className="text-red-500 text-sm" />
                        </div>
                    </div>
                    <div>
                        <Field
                            name="comments"
                            as="textarea"
                            placeholder="Comments"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-600 focus:outline-none"
                            rows="4"
                        />
                    </div>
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

export default ReachOutForm;
