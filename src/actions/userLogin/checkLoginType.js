"use server";

import fetchWrapper from "@/api/fetchWrapper";
import { headers } from "next/headers";

export async function checkLoginType(reportIdOrPhone) {
  const loginTypeCheckUrl = `/api/auth/user/login/check-type`;

  try {
    const response = await fetchWrapper(loginTypeCheckUrl, {
      method: "POST",
      body: JSON.stringify({ login_id: reportIdOrPhone }),
    });
    return response;
  } catch (error) {
    console.log({ error });
  }
}
