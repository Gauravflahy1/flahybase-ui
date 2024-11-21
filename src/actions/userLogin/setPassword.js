"use server";

export async function setPasswordApiRequest(payload, token) {
  const setPasswordRequest = `${process.env.NEXT_PUBLIC_API_URL}/api/user/create-password`;
  const requestedPayload = {
    password: payload.newPassword,
    confirm_password: payload.confirmPassword,
  };

  const response = await fetch(setPasswordRequest, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "69420",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(requestedPayload),
  });
  const data = await response.json();

  return data;
}
