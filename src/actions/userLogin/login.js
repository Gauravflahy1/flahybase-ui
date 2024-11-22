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

export async function changePasswordRequest(
  current_password,
  new_password,
  confirm_password
) {
  const changePasswordUrl = `/api/user/reset-password`;
  console.log({ changePasswordUrl });

  const response = await fetchWrapper(changePasswordUrl, {
    method: "POST",
    body: JSON.stringify({ current_password, new_password, confirm_password }),
  });
  return response;
}

export async function updateUserProfileRequest(payload, id) {
  const changeProfileUrl = `/api/user/${id}`;
  const response = await fetchWrapper(changeProfileUrl, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
  return response;
}
