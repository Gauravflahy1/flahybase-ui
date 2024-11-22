"use server";

import fetchWrapper from "@/api/fetchWrapper";

export async function login(username, password, password_type) {
  const loginUrl = `/api/auth/user/login`;

  const response = await fetchWrapper(loginUrl, {
    method: "POST",
    body: JSON.stringify({ username, password, password_type }),
  });
  return response;
}
