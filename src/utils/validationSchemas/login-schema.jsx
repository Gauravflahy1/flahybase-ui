import * as Yup from 'yup';

export const loginValidationSchema  = (t) => Yup.object({
    email: Yup.string()
      .trim()
      .email(t("validations.email.invalid"))
      .required(t("validations.email.required")),
    password: Yup.string()
      .test(
        "no-trimmed-spaces",
        t("validations.password.incorrectpassword"),
        (value) => value === value?.trim()
      )
      .min(6, t("validations.password.incorrectpassword"))
      .required(t("validations.password.required")),
  });