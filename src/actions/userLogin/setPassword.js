"use server";

import { patientApiRoutes } from "@/api/apiRoutes";
import fetchWrapper from "@/api/fetchWrapper";

export async function setPasswordApiRequest(payload) {
  const requestedPayload = {
    password: payload.newPassword,
    confirm_password: payload.confirmPassword,
  };

  const response = await fetchWrapper(patientApiRoutes.createPassword, {
    method: "POST",
    body: JSON.stringify(requestedPayload),
  });
  return response;
}
