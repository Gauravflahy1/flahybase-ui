import { decryptData, encryptData } from "./encryption";

export const getCookieInClient = (name) => {
  // Check if we are in the browser (client-side) by verifying if `document` is defined
  if (typeof document === "undefined") {
    return null; // Return null if we are on the server-side (SSR)
  }
  // Split the cookie string into individual cookies
  const cookies = document.cookie.split(";");

  // Iterate over cookies and find the one matching the name exactly
  for (let cookie of cookies) {
    // Trim spaces and check if the cookie name exactly matches
    cookie = cookie.trim();
    if (cookie.substring(0, name.length + 1) === name + "=") {
      return decryptData(cookie.substring(name.length + 1)); // Return the cookie value
    }
  }

  return null; // Return null if the cookie is not found
};

export const setCookieInClient = (name, value, days) => {
  const encryptedValue = encryptData(value);

  // set cookie
  var expires = "";
  var date = new Date();
  if (days) {
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = "; expires=" + date.toUTCString();
  } else {
    date.setTime(date.getTime() + 10 * 365 * 24 * 60 * 60);
    expires = "; expires" + date.toUTCString();
  }
  document.cookie = name + "=" + (encryptedValue || "") + expires + "; path=/";
};

export const deleteCookieInClient = (name) => {
  // delete cookies in client
  document.cookie = name + "=; path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
};
