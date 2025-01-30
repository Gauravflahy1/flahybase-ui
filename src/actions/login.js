"use server";

import fetchWrapper from "@/api/fetchWrapper";
import { defaultLocale } from "@/utils/constants";
import { labRoutes } from "@/api/apiRoutes";
import { getLocale } from "next-intl/server";

export async function login(email, password, userType = "admin") {
  const loginUrl = `/api/auth/${userType}/login`;
  const locale1 = await getLocale() || defaultLocale
  try {
    const response = await fetchWrapper(loginUrl, {
      method: "POST",
      body: JSON.stringify({ email, password, user_type:userType }),
      headers: {
        "Content-Type": "application/json",
        "Accept-Language":  locale1, 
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
