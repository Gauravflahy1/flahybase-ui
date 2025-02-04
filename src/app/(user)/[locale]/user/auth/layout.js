"use client";
import { patientRoutes, publicRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AuthLayout({ children }) {
  const t = useTranslations();
  const pathname = usePathname();

  const checkLoginScreen = pathname.includes(patientRoutes.login)
  return (
    <div className='flex min-h-screen h-auto items-center justify-center bg-[url("/images/auth-bg.svg")] bg-cover bg-center bg-no-repeat py-3'>
      <div className="rounded-xl md:px-8 px-4 py-10 w-[calc(100%-30px)] max-w-[487px] text-center bg-white/30 backdrop-blur-md bg-opacity-20">
        <Link href={publicRoutes.baseRoute} className="text-center mb-6 cursor-pointer flex items-center justify-center gap-2">
          <div className="text-2xl flex items-center gap-2 logo">
            <Image
              width={50}
              height={47}
              src="/images/flahybaseIcon.svg"
              alt="Logo"
            />
            <p ><b>FLAHY</b>RECOVERY™</p>
          </div>
        </Link>
        {checkLoginScreen && <h2 className="text-2xl font-semibold display-style my-2 ">
          {t("adminAddNewPatient.welCome")}
        </h2>}
        {children}
      </div>
    </div>
  );
}
