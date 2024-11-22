"use server";

import fetchWrapper from "@/api/fetchWrapper";

export async function verify2fa(code, email) {
  const loginTypeCheckUrl = `/api/auth/verify-2fa-code`;

  const response = await fetchWrapper(loginTypeCheckUrl, {
    method: "POST",
    body: JSON.stringify({ code, email }),
  });

  console.log('response', response)
  return response;
}
