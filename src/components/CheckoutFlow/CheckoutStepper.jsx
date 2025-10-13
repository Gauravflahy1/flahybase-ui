"use client";
import React, { useEffect, useState } from "react";
import { Steps, Button } from "antd";
import { Formik, Form } from "formik";
import * as Yup from "yup";

import AccountDetails from "./AccountDetails";
import DeliveryAddress from "./DeliveryAddress";
import ShippingMethod from "./ShippingMethod";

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
    .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits"),
  gender: Yup.string().required("Please select your gender"),
  email: Yup.string()
    .required("Email is required")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter a valid email address"
    ),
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
    .matches(/^[0-9]{6}$/, "ZIP Code must be 6 digits"),
});

// Steps
const steps = [
  { title: <>Create<br />Account</>, component: AccountDetails, validation: accountValidation, heading: "Create Account" },
  { title: <>Delivery<br />Address</>, component: DeliveryAddress, validation: addressValidation, heading: "Delivery Address" },
  { title: <>Shipping<br />Method</>, component: ShippingMethod, heading: "Shipping Method" },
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
  country: "India",
  state: "",
  city: "",
  pincode: "",
};

const StepperPage = ({ product }) => {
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
        `Flahy - Care as Unique as You™`,
        (order_id) => {
          setOrderId(order_id);
          
          const redirectSlug = product?.slug === "flahyrecovery" ? "oncology" : product?.slug;
      
          window.location.replace(`/en/${redirectSlug}?order_id=${order_id}&orderConfirmation=true`);
        }
      );
      
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoader(false);
    }
  };

  const CurrentStepComponent = steps[current].component;
  const CurrentStepHeading = steps[current].heading;

  if (!isClient) return null;

  return (
    <div className="xl:pr-[60px]">
      {/* Stepper */}
      <div className="flex justify-between items-center mb-[20px] relative">
        <div
          className={`absolute top-[10px] left-[40px] 2xl:w-[87%] xl:w-[85%] lg:w-[81%] md:w-[76%] sm:w-[77%] w-[79%] h-[1px] ${'bg-black'
            }`}
        ></div>
        {steps.map((item, index) => (
          <div key={item.title} className="flex flex-col justify-center items-center text-center">
            <div
              className={`w-[22px] h-[22px] flex items-center justify-center text-xs font-bold leading-[32px] rounded-full border-2  z-10 ${current >= index
                ? 'bg-[#2BAEA6] border-[#2BAEA6] text-white'
                : 'bg-[#8BD2CA] border-[#8BD2CA] text-white'
                }`}
            >
              {index + 1}
            </div>
            <p
              className={`md:mt-3 mt-1 md:text-lg text-[13px] font-semibold md:leading-[120%] leading-[15px] text-[#4F4F4F]
              }`}
            >
              {item.title}
            </p>
          </div>
        ))}
      </div>

      <div className='py-2 border-b border-[#ACACAC] mb-1'>
        <h2 className='text-[24px] leading-[28px] font-semibold'>{CurrentStepHeading}</h2>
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

            <div className={`flex justify-between pt-4 gap-${current > 0 ? 2 : 0}`}>
              {current > 0 ? (
                <button
                  type="button"
                  onClick={prev}
                  disabled={loader}
                  className="px-6 py-2 w-full rounded bg-[#7f7f7f] text-white font-semibold hover:bg-gray-300"
                >
                  Previous
                </button>
              ) : (
                <div />
              )}

              <button
                type="submit"
                disabled={loader}
                className="px-6 py-2 w-full rounded bg-[#2BAEA6] text-white hover:[#2BAEA6] h-[45px] text-lg font-semibold leading-none"
              >
                {current === steps.length - 1 ? `${loader ? 'Please wait...' : 'Order Now'}` : 'Continue to Next Step'}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default StepperPage;
