import Link from "next/link";
import React from "react";
export default function AppFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="font-proxima p-4 m-0 bg-white items-center text-center text-black border-t-slate-200 border-1 font-normal">
      &copy; {currentYear} Flahy Inc. All rights reserved.
      <div className="font-proxima flex gap-1 justify-center text-blue-600">
        <Link href="/privacy-policy">Privacy Policy</Link>
        <div>|</div>
        <Link href="/terms-condition">Terms and Conditions</Link>
        <div>|</div>
        <Link href="/opportunity">Opportunities</Link>
      </div>
    </div>
  );
}
