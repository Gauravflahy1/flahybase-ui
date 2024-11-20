export const isValidPhoneNumber = (value) => {
  const phoneRegex =
    /^\+?(\d{1,3})?[-.\s]?(\(?\d{1,4}\)?[-.\s]?)?(\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,4})$/;
  if (value && phoneRegex.test(value)) {
    return true;
  }
  return false;
};
