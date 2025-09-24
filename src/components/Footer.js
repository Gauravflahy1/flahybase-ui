import Link from "next/link";
import React from "react";
export default function AppFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="p-4 m-0 bg-white custom-font items-center text-center text-black border-t-slate-200 border-1">
      &copy; {currentYear} Flahy Inc. All rights reserved.<div className="flex gap-2 justify-center">
        <Link href="/terms-condition">Terms and Conditions</Link>
        <div>|</div>
        <Link href="/privacy-policy">Privacy Policy</Link>
      </div>
    </div>
  );
}
