"use server";
import { patientApiRoutes } from "@/api/apiRoutes";
import fetchWrapper from "@/api/fetchWrapper";
import { toLowerCase } from "@/utils";

export async function verifyNumber(payload) {
  const response = await fetchWrapper(patientApiRoutes.sendOtp, {
    method: "POST",
    body: JSON.stringify({ contact: payload }),
  });
  return response;
}

export async function verifyContactFistTime(conatact, reportId) {
  const response = await fetchWrapper(patientApiRoutes.verifyContact, {
    method: "POST",
    body: JSON.stringify({ contact: conatact, report_id: reportId }),
  });
  return response;
}

export async function saveMissingFields(payload) {
  const requestedPayload = {
    first_name: payload.firstName,
    middle_name: payload.middleName,
    last_name: payload.lastName,
    email: toLowerCase(payload.email),
    contact: payload.phoneNumber,
    user_type: 1,
    date_of_birth: payload.dob,
    gender: payload.gender,
    otp: payload.otp,
  };

  const response = await fetchWrapper(patientApiRoutes.saveMissingFields, {
    method: "POST",
    body: JSON.stringify(requestedPayload),
  });

  return response;
}
