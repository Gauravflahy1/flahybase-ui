"use server";

import fetchWrapper from "@/api/fetchWrapper";
import { getServerCookie } from "./setEncryptedCookie";

export async function login(email, password, userType = "admin") {
  const loginUrl = `/api/auth/${userType}/login`;
  const deviceToken = (await getServerCookie("deviceToken")) || null;
  try {
    const response = await fetchWrapper(loginUrl, {
      method: "POST",
      body: JSON.stringify({ email, password }),
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "69420",
        deviceToken: deviceToken,
      },
    });
    return response;
  } catch (err) {
    throw err;
  }
}
