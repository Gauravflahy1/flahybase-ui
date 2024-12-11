import { getServerCookie } from "@/actions/setEncryptedCookie";
import { localstorageKeys } from "@/utils/constants";
import { decryptData } from "@/utils/functions/encryption";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { handleLogout } from "@/utils/functions/helperFunctions";
import { patientRoutes } from "@/utils/routes";
// import { redirect } from "next/navigation";
import { toast } from "react-toastify";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const fetchWrapper = async (url, options = {}) => {
  const applicationEnvironment = process.env.NEXT_PUBLIC_APP_ENVIRONMENT;
  const fullUrl = `${API_BASE_URL}${url}`;
  // const router = useRouter();

  // Get the authToken from cookies
  const authTokenCookie = getCookieInClient(localstorageKeys.token);
  const serverAuthToken = await getServerCookie(localstorageKeys.token);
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
  try {
    console.log({ fullUrl }, { config });

    const response = await fetch(fullUrl, config);

    // Check if the response is ok (status code in the range 200-299)
    if (!response.ok) {
      const data = await response.json();
      if (response.status == 401) {
        // Handle unauthorized access (401 Unauthorized)
        toast.error(data.errors[0].message);
        handleLogout();
        return;
      }
      // You can customize the error handling
      return data;

      // const error = await response.json();
      // throw error;
    }

    // If the response is not a void response (like a POST request), return the JSON
    if (response.status !== 204) {
      const data = await response.json();
      // if (data?.isMissingFields) {
      //   const urlToRedirect = `${patientRoutes.setDetails}`;
      //   redirect(urlToRedirect);
      //   return;
      // }
      return data;
    }

    return null; // For responses like 204 No Content
  } catch (error) {
    console.error("Fetch error:", error);
    throw error; // Re-throw the error for handling in the calling code
  }
};

export default fetchWrapper;
