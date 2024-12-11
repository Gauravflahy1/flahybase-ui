"use server";

import { patientApiRoutes } from "@/api/apiRoutes";
import fetchWrapper from "@/api/fetchWrapper";
import { getServerCookie } from "../setEncryptedCookie";

export async function login(username, password, password_type) {
  const deviceToken = await getServerCookie("deviceToken");
  const response = await fetchWrapper(patientApiRoutes.userLogin, {
    method: "POST",
    body: JSON.stringify({ username, password, password_type }),
    // headers: {
    //   "Content-Type": "application/json",
    //   "device-token": deviceToken || "",
    // },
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
