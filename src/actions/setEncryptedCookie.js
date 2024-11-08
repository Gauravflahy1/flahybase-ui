"use server"
import { cookies } from 'next/headers';
import { encryptData } from "@/utils/functions/encryption";

export async function setEncryptedCookie(name, value) {
    const encryptedValue = encryptData(value);
    const cookieExpiryMinutes = process.env.NEXT_PUBLIC_COOKIE_EXPIRY_TIME;

    cookies().set({
        name: name,
        value: encryptedValue,
        path: "/",
        httpOnly: false,
        secure: true,
        maxAge: 60 * cookieExpiryMinutes,
    });
}
