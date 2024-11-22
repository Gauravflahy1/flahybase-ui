"use server";

import fetchWrapper from "@/api/fetchWrapper";

export async function login(email, password, userType = "admin") {
  const loginUrl = `/api/auth/${userType}/login`;

  const response = await fetchWrapper(loginUrl, {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  return response;
}
