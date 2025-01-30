import * as Yup from "yup";
import { noSpacesRegex } from "../regex";

// Profile Validation Schema
export const profileValidationSchema = (t) =>
  Yup.object().shape({
    first_name: Yup.string()
      .matches(noSpacesRegex, t("Profile.form.nameError"))
      .required(t("Profile.form.nameRequired")),
    contact: Yup.string()
      .matches(/^[0-9]+$/, t("Profile.form.phoneError"))
      .required(t("Profile.form.phoneRequired"))
      .max(10, "Phone number must be at least 10 digits")
      .min(10, "Phone number must be at least 10 digits"),
    email: Yup.string()
      .trim()
      .email(t("Profile.form.emailError"))
      .required(t("Profile.form.emailRequired")),
  });

// Password Validation Schema
export const passwordValidationSchema = (t, setPassword) =>
  Yup.object().shape({
    currentPassword: setPassword
      ? Yup.string().required(
        t("ChangePassword.form.currentPasswordRequired")
      )
      : Yup.string(),
    newPassword: Yup.string()
      .min(6, t("ChangePassword.form.passwordLength"))
      .required(t("ChangePassword.form.newPasswordRequired")),
    confirmPassword: Yup.string()
      .oneOf(
        [Yup.ref("newPassword")],
        t("ChangePassword.form.passwordMismatch")
      )
      .required(t("ChangePassword.form.confirmPasswordRequired")),
  });
