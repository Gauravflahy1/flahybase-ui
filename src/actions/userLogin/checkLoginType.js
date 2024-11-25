"use server";

import fetchWrapper from "@/api/fetchWrapper";
import { headers } from "next/headers";

export async function checkLoginType(reportIdOrPhone) {
  const loginTypeCheckUrl = `/api/auth/user/login/check-type`;
  try {
    const response = await fetchWrapper(loginTypeCheckUrl, {
      method: "POST",
      body: JSON.stringify({ login_id: reportIdOrPhone }),
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "69420",
      },
    });
    return response;
  } catch (error) {
    console.log({ error });
  }
}

export async function labDashboard() {
  const loginTypeCheckUrl = `/api/lab/dashboard`;
  try {
    const response = await fetchWrapper(loginTypeCheckUrl);
    return response;
  } catch (error) {
    console.log({ error });
  }
}

export async function labPatients() {
  const loginTypeCheckUrl = `/api/lab/all-patient`;
  try {
    const response = await fetchWrapper(loginTypeCheckUrl);
    return response;
  } catch (error) {
    console.log({ error });
  }
}

export async function labSpecimenReports() {
  const loginTypeCheckUrl = `/api/report/report-list`;
  try {
    const response = await fetchWrapper(loginTypeCheckUrl);
    return response;
  } catch (error) {
    console.log({ error });
  }
}

export async function addLabsFlahyRecoveryOrder(payload) {
  const loginTypeCheckUrl = `/api/report/create-user-sample`;
  try {
    const response = await fetchWrapper(loginTypeCheckUrl, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response;
  } catch (error) {
    console.log({ error });
  }
}
