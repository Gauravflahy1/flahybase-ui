import * as Yup from 'yup';
import { noSpacesRegex } from '../regex';

// Schemas for create and update report
export const createPersonalInfoValidationSchema = (t) => Yup.object({
  specimenId: Yup.string()
    .trim()
    .required(t("validation.specimenId")),
  first_name: Yup.string()
    .max(50)
    .matches(noSpacesRegex, t("validation.invalid.firstName"))
    .required(t("validation.firstName")),
  last_name: Yup.string()
    .max(50)
    .matches(noSpacesRegex, t("validation.invalid.lastName")),
    // .required(t("validation.lastName")),
  middle_name: Yup.string()
    .max(50)
    .matches(noSpacesRegex, t("validation.invalid.middleName")),
  email: Yup.string()
    .email(t("validation.email.invalid"))
    .required(t("validation.email.required")),
  gender: Yup.string().required(t("validation.gender")),
  cancerId: Yup.string().required(t("validation.cancerId")),
  date_of_birth: Yup.date()
    .max(new Date(), t("validation.dob.valid"))
    .required(t("validation.dob.required")),
  contact: Yup.string()
    .matches(/^\d{10}$/, t("validation.contact.valid"))
    .required(t("validation.contact.required")),
  file: Yup.array()
    .min(1, t("validation.files.min"))
    .required(t("validation.files.required")),
});

export const createValidationSchema = (t) => Yup.object({
  specimenId: Yup.string()
    .trim()
    .required(t("validation.specimenId")),
  first_name: Yup.string()
    .max(50)
    .matches(noSpacesRegex, t("validation.invalid.firstName"))
    .required(t("validation.firstName")),
  contact: Yup.string()
    .matches(/^\d{10}$/, t("validation.contact.valid"))
    .required(t("validation.contact.required")),
  file: Yup.array()
    .min(1, t("validation.files.min"))
    .required(t("validation.files.required")),
});
