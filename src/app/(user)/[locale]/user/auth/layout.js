"use client";
import { patientRoutes, publicRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

export default function AuthLayout({ children }) {
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();

  const checkLoginScreen = pathname.includes(patientRoutes.login)
  return (
    <div className='flex min-h-screen h-auto items-center justify-center bg-[url("/images/auth-bg.svg")] bg-cover bg-center bg-no-repeat py-3'>
      <div className="rounded-xl px-8 py-10 w-[calc(100%-30px)] max-w-[487px] text-center bg-white/30 backdrop-blur-md bg-opacity-20">
        <div onClick={()=> router.push(publicRoutes.baseRoute)} className="text-center mb-6 cursor-pointer">
          <Image
            width={345}
            height={47}
            src="/images/flahybase-logo.svg"
            alt="Logo"
            className="m-auto"
          />
        </div>
       {checkLoginScreen && <h2 className="text-2xl font-semibold display-style mb-2">
          {t("adminAddNewPatient.welCome")}
        </h2>}
        {children}
      </div>
    </div>
  );
}
