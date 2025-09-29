'use client';
import React, { useState } from 'react';
import * as Yup from 'yup';
import { Steps, Button, Select } from 'antd';
import { Formik, Form } from 'formik';
import AccountDetails from './AccountDetails';
import DeliveryAddress from './DeliveryAddress';
import ShippingMethod from './ShippingMethod';
import { useEffect } from 'react';
import fetchWrapper from '@/api/fetchWrapper';
import { initiateRazorpayPayment } from '@/api/fetchProductDetails';

const { Step } = Steps;
const { Option } = Select;
export const countries = [
  { label: "Select", value: "" },
  { label: "India", value: "INDIA" },
  { label: "United States", value: "USA" },
  { label: "Canada", value: "CANADA" },
];

export const states = [
  { label: "Select", value: "" },
  { label: "India", value: "INDIA" },
  { label: "United States", value: "USA" },
  { label: "Canada", value: "CANADA" },
];

// ---------- Validation Schemas ---------- //
const accountValidation = Yup.object({
  first_name: Yup.string().required('First Name is required'),
  last_name: Yup.string().required('Last Name is required'),
  contact: Yup.string()
    .required('Phone number is required')
    .matches(/^[0-9]{10,15}$/, 'Phone number must be 10 to 15 digits'),
  gender: Yup.string().required('Please select your gender'),
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  date_of_birth: Yup.date()
    .required('Date of Birth is required')
    .max(new Date(), 'Date of Birth cannot be in the future'),
});

const addressValidation = Yup.object({
  address_line_1: Yup.string().required('Address Line 1 is required'),
  address_line_2: Yup.string(), // optional
  country: Yup.string().required('Please select your country'),
  state: Yup.string().required('Please select your state'),
  city: Yup.string().required('City is required'),
  pincode: Yup.string()
    .required('ZIP Code is required')
    .matches(/^[0-9]{4,10}$/, 'ZIP Code must be 4 to 10 digits'),
});

const steps = [
  { title: 'Create Account', component: AccountDetails, validation: accountValidation },
  { title: 'Delivery Address', component: DeliveryAddress, validation: addressValidation },
  { title: 'Shipping Method', component: ShippingMethod },
];

const initialValues = {
  first_name: '',
  last_name: '',
  contact: '',
  gender: '',
  email: '',
  date_of_birth: '',
  address_line_1: '',
  address_line_2: '',
  country: '',
  state: '',
  city: '',
  pincode: '',
};

const StepperPage = ({ product }) => {

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true)
  }, [])

  const [current, setCurrent] = useState(0);

  const next = async (values, actions) => {
    try {
      await steps[current].validation.validate(values, { abortEarly: false });
      setCurrent(current + 1);
    } catch (err) {
      const errors = {};
      err.inner.forEach((e) => (errors[e.path] = e.message));
      actions.setErrors(errors);
    }
  };

  const prev = () => setCurrent(current - 1);

  const submitForm = async (values) => {
    try {
      const payload = {
        ...values,
        product_name: product?.slug,
      }
      const response = await fetchWrapper('/create-order', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      const data = await response;

      initiateRazorpayPayment(data, payload, product?.amount, product?.slug);
    }
    catch (error) {
      console.log(error);
    }
    finally {
      console.log('first')
    }
  };

  const CurrentStepComponent = steps[current].component;

  if (!isClient) {
    return null;
  }

  return (
    <div style={{ maxWidth: 600, margin: 'auto' }}>
      <Steps current={current} style={{ marginBottom: 24 }}>
        {steps.map((item) => (
          <Step key={item.title} title={item.title} />
        ))}
      </Steps>

      <Formik
        initialValues={initialValues}
        validationSchema={steps[current].validation}
        onSubmit={(values, actions) => {
          if (current === steps.length - 1) {
            submitForm(values);
          } else {
            next(values, actions);
          }
        }}
      >
        {(formik) => (
          <Form>
            <CurrentStepComponent formik={formik} />

            <div style={{ marginTop: 24 }}>
              {current > 0 && (
                <Button onClick={prev} style={{ marginRight: 8 }}>
                  Previous
                </Button>
              )}
              <Button type="primary" htmlType="submit">
                {current === steps.length - 1 ? 'Submit' : 'Next'}
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default StepperPage;
