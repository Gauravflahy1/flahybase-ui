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
      console.error(error);
    } finally {
      setLoader(false);
    }
  };

  const CurrentStepComponent = steps[current].component;

  if (!isClient) return null;

  return (
    <div style={{ maxWidth: 600, margin: "auto" }}>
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
              <Button type="primary" htmlType="submit" loading={loader}>
                {current === steps.length - 1 ? "Order Now" : "Next"}
              </Button>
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
