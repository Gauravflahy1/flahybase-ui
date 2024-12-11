"use server";
import { cookies } from "next/headers";
import { encryptData } from "@/utils/functions/encryption";

export async function setEncryptedCookie(name, value) {
  const encryptedValue = encryptData(value);
  const cookieExpiryMinutes = process.env.NEXT_PUBLIC_COOKIE_EXPIRY_TIME;
  const applicationEnvironment = process.env.NEXT_PUBLIC_APP_ENVIRONMENT;

  cookies().set({
    name: name,
    value: applicationEnvironment === "production" ? encryptedValue : value,
    path: "/",
    httpOnly: false,
    secure: true,
    maxAge: 60 * cookieExpiryMinutes,
  });
}

export const getServerCookie = async (name) => {
  const cookieStore = await cookies();
  const token = await cookieStore.get(name);
  return token?.value || null;
};
