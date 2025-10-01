"use client";
import React, { useEffect, useState } from "react";
import { Steps, Button } from "antd";
import { Formik, Form } from "formik";
import * as Yup from "yup";

import AccountDetails from "./AccountDetails";
import DeliveryAddress from "./DeliveryAddress";
import ShippingMethod from "./ShippingMethod";
import OrderConfirmationModal from "./OrderConfirmationModal";

import fetchWrapper from "@/api/fetchWrapper";
import { initiateRazorpayPayment } from "@/api/fetchProductDetails";
import { paymentRoutes } from "@/utils/routes";
import { toast } from "react-toastify";

const { Step } = Steps;

// Validation schemas
const accountValidation = Yup.object({
  first_name: Yup.string().required("First Name is required"),
  last_name: Yup.string().required("Last Name is required"),
  contact: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]{10,15}$/, "Phone number must be 10 to 15 digits"),
  gender: Yup.string().required("Please select your gender"),
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  date_of_birth: Yup.date()
    .required("Date of Birth is required")
    .max(new Date(), "Date of Birth cannot be in the future"),
});

const addressValidation = Yup.object({
  address_line_1: Yup.string().required("Address Line 1 is required"),
  address_line_2: Yup.string(),
  country: Yup.string().required("Please select your country"),
  state: Yup.string().required("Please select your state"),
  city: Yup.string().required("City is required"),
  pincode: Yup.string()
    .required("ZIP Code is required")
    .matches(/^[0-9]{4,10}$/, "ZIP Code must be 4 to 10 digits"),
});

// Steps
const steps = [
  { title: "Create Account", component: AccountDetails, validation: accountValidation },
  { title: "Delivery Address", component: DeliveryAddress, validation: addressValidation },
  { title: "Shipping Method", component: ShippingMethod },
];

// Initial form values
const initialValues = {
  first_name: "",
  last_name: "",
  contact: "",
  gender: "",
  email: "",
  date_of_birth: "",
  address_line_1: "",
  address_line_2: "",
  country: "",
  state: "",
  city: "",
  pincode: "",
};

const StepperPage = ({ product }) => {
  console.log("product",product)
  const [current, setCurrent] = useState(0);
  const [loader, setLoader] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const next = async (values, actions) => {
    try {
      if (steps[current].validation) {
        await steps[current].validation.validate(values, { abortEarly: false });
      }
      setCurrent(current + 1);
    } catch (err) {
      const errors = {};
      err.inner.forEach((e) => (errors[e.path] = e.message));
      actions.setErrors(errors);
    }
  };

  const prev = () => setCurrent(current - 1);

  const submitForm = async (values) => {
    setLoader(true);
    try {
      const payload = {
        ...values,
        product_name: product?.slug,
      };
      const response = await fetchWrapper(paymentRoutes.createOrder, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (response.errors || response.error) {
        toast.error(response.error || response.errors[0]?.message || "Something went wrong");
        return;
      }

      const data = await response;

      initiateRazorpayPayment(
        data,
        payload,
        product?.amount,
        product?.slug,
        (order_id) => {
          setOrderId(order_id);
          setShowModal(true);
        }
      );
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoader(false);
    }
  };

  const CurrentStepComponent = steps[current].component;

  if (!isClient) return null;

  return (
    <div className="pl-[200px] p-6">
      {/* Stepper */}
      <div className="flex justify-between items-center mb-8">
        {steps.map((item, index) => (
          <div key={item.title} className="flex-1 text-center relative">
            <div
              className={`w-8 h-8 mx-auto flex items-center justify-center rounded-full border-2 relative z-10 ${
                current >= index
                  ? 'bg-teal-500 border-teal-500 text-white'
                  : 'bg-white border-gray-300 text-gray-400'
              }`}
            >
              {index + 1}
            </div>
            <p
              className={`mt-2 text-xs font-medium ${
                current >= index ? 'text-teal-600' : 'text-gray-400'
              }`}
            >
              {item.title}
            </p>
            {index < steps.length - 1 && (
              <div
                className={`absolute top-4 left-[55%] w-full h-[2px] ${
                  'bg-black'
                }`}
              ></div>
            )}
          </div>
        ))}
      </div>

      <div className='py-2 border-b border-[#ACACAC] mb-4'>
        <h2 className='text-[24px] leading-[28px] font-semibold'>Create Account</h2>
      </div>

      {/* Form */}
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
          <Form className="space-y-4">
            {CurrentStepComponent && <CurrentStepComponent formik={formik} />}

            <div className="flex justify-between pt-4">
              {current > 0 ? (
                <button
                  type="button"
                  onClick={prev}
                  className="px-6 py-2 rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
                >
                  Previous
                </button>
              ) : (
                <div />
              )}

              <button
                type="submit"
                disabled={loader}
                className="px-6 py-2 rounded bg-teal-500 text-white font-medium hover:bg-teal-600"
              >
                {current === steps.length - 1 ? 'Order Now' : 'Continue to Next Step'}
              </button>
            </div>
          </Form>
        )}
      </Formik>

      {/* ✅ Confirmation Modal */}
      <OrderConfirmationModal
        show={showModal}
        onClose={() => {
          window.location.href = `/en/user/auth/login`;
          setShowModal(false)}}
        orderId={orderId}
      />
    </div>
  );
};

export default StepperPage;
