import * as Yup from "yup";

export const profileValidationSchema = Yup.object().shape({
    first_name: Yup.string().required("Name is required"),
    contact: Yup.string()
      .matches(/^[0-9]+$/, "Phone must be a number")
      .required("Phone is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
  });
  

  export const passwordValidationSchema = Yup.object().shape({
    current_password: Yup.string().required("Current Password is required"),
    new_password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("New Password is required"),
    confirm_password: Yup.string()
      .oneOf([Yup.ref("new_password")], "Passwords must match")
      .required("Confirm Password is required"),
  });