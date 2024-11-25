"use server";

import { patientApiRoutes } from "@/api/apiRoutes";
import fetchWrapper from "@/api/fetchWrapper";

export async function login(username, password, password_type) {
  const response = await fetchWrapper(patientApiRoutes.userLogin, {
    method: "POST",
    body: JSON.stringify({ username, password, password_type }),
  });
  return response;
}

export async function changePasswordRequest(
  current_password,
  new_password,
  confirm_password
) {
  const response = await fetchWrapper(patientApiRoutes.resetPassword, {
    method: "POST",
    body: JSON.stringify({ current_password, new_password, confirm_password }),
  });
  return response;
}

export async function updateUserProfileRequest(payload, id) {
  const response = await fetchWrapper(`${patientApiRoutes.user}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
  return response;
}
