"use server";

import fetchWrapper from "@/api/fetchWrapper";

export async function verifyNumber(payload) {
  const sentOtpRequesturl = `/api/auth/user/send-otp`;
  const response = await fetchWrapper(sentOtpRequesturl, {
    method: "POST",
    body: JSON.stringify({ contact: payload }),
  });
  return response;
}

export async function saveMissingFields(payload) {
  const saveUserDetailsRequest = `/api/user/save-missing-details`;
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

  const response = await fetchWrapper(saveUserDetailsRequest, {
    method: "POST",
    body: JSON.stringify(requestedPayload),
  });

  return response;
}
