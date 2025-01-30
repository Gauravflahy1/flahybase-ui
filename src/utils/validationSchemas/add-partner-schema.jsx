import * as Yup from "yup";
import { noSpacesRegex } from "../regex";

// Assuming `t` and `noSpacesRegex` are defined/imported elsewhere
export const addPartnerValidationSchema = (t) =>
  Yup.object({
    name: Yup.string()
      .max(50)
      .matches(noSpacesRegex, t("validationMessages.invalid.name"))
      .required(t("validationMessages.required.name")),
    email: Yup.string()
      .trim()
      .email(t("validationMessages.invalid.email"))
      .required(t("validationMessages.required.email")),
    contact: Yup.string()
      .matches(/^\d{10}$/, t("validationMessages.invalid.phone"))
      .required(t("validationMessages.required.phone")),
    address_line: Yup.string().required(
      t("validationMessages.required.address_line")
    ),
    postal_code: Yup.string()
      .matches(/^\d{6}$/, t("validationMessages.invalid.postal_code"))
      .required(t("validationMessages.required.postal_code")),
    state: Yup.string()
      .max(50)
      .required(t("validationMessages.required.state"))
      .matches(noSpacesRegex, t("validationMessages.invalid.state")),
    city: Yup.string()
      .max(50)
      .required(t("validationMessages.required.city"))
      .matches(noSpacesRegex, t("validationMessages.invalid.city")),
  });
