export const isValidPhoneNumber = (value) => {
  const phoneRegex =
    /^\+?(\d{1,3})?[-.\s]?(\(?\d{1,4}\)?[-.\s]?)?(\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,4})$/;
  if (value && phoneRegex.test(value)) {
    return true;
  }
  return false;
};

export const handleLogout = async () => {
  sessionStorage.clear();
  document.cookie = "user_type=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
  document.cookie = "is_new_user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
  document.cookie =
    "auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
  document.cookie = "user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
  document.cookie =
    "login_user_id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
  document.cookie =
    "deviceToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";

  window.location.reload();
};
