import { login } from "@/actions/login";
import { getServerCookie } from "@/actions/setEncryptedCookie";
import { decryptData } from "@/utils/functions/encryption";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const fetchWrapper = async (url, options = {}) => {
  const applicationEnvironment = process.env.NEXT_PUBLIC_APP_ENVIRONMENT;
  const fullUrl = `${API_BASE_URL}${url}`;

  // Get the authToken from cookies
  const authTokenCookie = getCookieInClient("auth_token");
  const serverAuthToken = await getServerCookie("auth_token");
  const deviceToken = (await getCookieInClient("deviceToken")) || null;
  const decodedEncryptedToken = decodeURIComponent(authTokenCookie);
  const authToken =
    decodedEncryptedToken && applicationEnvironment === "production"
      ? decryptData(decodedEncryptedToken)
      : authTokenCookie || null;

  const decryptedserverAuthToken =
    serverAuthToken && applicationEnvironment === "production"
      ? decryptData(serverAuthToken)
      : serverAuthToken || null;

  const defaultOptions = {
    method: "GET", // Default method
    headers: {
      "Content-Type": "application/json",
      // Add authToken if available
      ...(authToken
        ? { Authorization: `Bearer ${authToken}` }
        : serverAuthToken && {
            Authorization: `Bearer ${decryptedserverAuthToken}`,
          }),
      ...options.headers, // Include any additional headers passed in options
    },
  };

  const config = { ...defaultOptions, ...options };
  console.log({ config });
  try {
    const response = await fetch(fullUrl, config);
    console.log(await response.json());

    // Check if the response is ok (status code in the range 200-299)
    if (!response.ok) {
      // You can customize the error handling
      const data = await response.json();
      return data;
      // throw new Error(error.message || "Something went wrong");
    }

    // If the response is not a void response (like a POST request), return the JSON
    if (response.status !== 204) {
      const data = await response.json();
      return data;
    }

    return null; // For responses like 204 No Content
  } catch (error) {
    console.error("Fetch error:", error);
    throw error; // Re-throw the error for handling in the calling code
  }
};

export default fetchWrapper;
