"use server";

import fetchWrapper from "@/api/fetchWrapper";

export async function setPasswordApiRequest(payload) {
  const setPasswordRequest = `/api/user/create-password`;

  const requestedPayload = {
    password: payload.newPassword,
    confirm_password: payload.confirmPassword,
  };

  const response = await fetchWrapper(setPasswordRequest, {
    method: "POST",
    body: JSON.stringify(requestedPayload),
  });
  return response;
}
