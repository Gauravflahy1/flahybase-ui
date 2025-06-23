'use client';
import { defaultLocale } from "@/utils/constants";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { redirect } from "next/navigation";

const locale = getCookieInClient('NEXT_LOCALE') || defaultLocale


export default function LandingPage() {
  redirect(`/${locale}/oncology`);
  return null;
}