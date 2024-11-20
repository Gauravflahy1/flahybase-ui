"use server";

export async function verifyNumber(payload, token) {
  const sentOtpRequest = `${process.env.NEXT_PUBLIC_API_URL}/auth/user/send-otp`;

  const response = await fetch(sentOtpRequest, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "69420",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ contact: payload }),
  });
  const data = await response.json();
  return data;
}

export async function saveMissingFields(payload, token) {
  const saveUserDetailsRequest = `${process.env.NEXT_PUBLIC_API_URL}/api/user/save-missing-details`;
  const requestedPayload = {
    first_name: payload.firstName,
    middle_name: payload.middleName,
    last_name: payload.lastName,
    email: payload.email,
    contact: payload.phoneNumber,
    user_type: 1,
    date_of_birth: payload.dob,
    gender: payload.gender,
    otp: payload.otp,
  };
  console.log({ requestedPayload });

  const response = await fetch(saveUserDetailsRequest, {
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
