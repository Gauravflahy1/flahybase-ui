import * as Yup from 'yup';
import { noSpacesRegex } from '../regex';


export const addPatientValidationSchema = (t) => Yup.object({
    first_name: Yup.string()
      .max(50, t("validationMessages.max.firstName"))
      .matches(noSpacesRegex, t("validationMessages.invalid.firstName"))
      .required(t("validationMessages.required.firstName")),
    last_name: Yup.string()
      .matches(noSpacesRegex, t("validationMessages.invalid.lastName")),
      // .required(t("validationMessages.required.lastName")),
    email: Yup.string()
      .trim()
      .transform((value) => value && value.toLowerCase())
      .email(t("validationMessages.invalid.email"))
      .required(t("validationMessages.required.email")),
    contact: Yup.string()
      .matches(/^\d{10}$/, t("validationMessages.invalid.phone"))
      .required(t("validationMessages.required.phone")),
    date_of_birth: Yup.date()
      .max(new Date(), `${t("validationMessages.invalid.dob")}`)
      .required(t("validationMessages.required.dob")),
    gender: Yup.string().required(t("validationMessages.required.gender")),
  });