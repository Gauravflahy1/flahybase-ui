"use server";

import fetchWrapper from "@/api/fetchWrapper";
import { getServerCookie } from "./setEncryptedCookie";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { defaultLocale } from "@/utils/constants";
import { labRoutes } from "@/api/apiRoutes";

export async function login(email, password, userType = "admin") {
  const loginUrl = `/api/auth/${userType}/login`;
  const deviceToken = (await getServerCookie("deviceToken")) || null;
  const locale = getCookieInClient('NEXT_LOCALE') || defaultLocale
  try {
    const response = await fetchWrapper(loginUrl, {
      method: "POST",
      body: JSON.stringify({ email, password, user_type:userType }),
      headers: {
        "Content-Type": "application/json",
        "Accept-Language":  locale, 
        // "device-token": deviceToken || "",
      },
    });
    return response;
  } catch (err) {
    throw err;
  }
}

export async function twoFaSettings(isAuth) {
  const loginUrl = labRoutes.updateTwoFA;
  try {
    const response = await fetchWrapper(loginUrl, {
      method: "POST",
      body: JSON.stringify({ two_fa: !isAuth }),
    });
    return response;
  } catch (err) {
    throw err;
  }
}
