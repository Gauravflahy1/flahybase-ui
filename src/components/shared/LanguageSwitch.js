"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import Modal from "@/ui/modals/Modal";
import LanguageSelector from "./components/LanguageSelect";

export default function LanguageSwitcher() {
    const router = useRouter();
    const pathname = usePathname();
    const t = useTranslations('LanguageSwitch')
    const languageNameCookie = getCookieInClient("NEXT_LOCALE");
    const [isOpen, setIsOpen] = useState(false);

    const handleLanguageChange = (code) => {
        // Extract current path without locale
        const [, currentLocale, ...restPath] = pathname.split("/");
        const newPath = `/${code}/${restPath.join("/")}`;
        router.push(newPath); // Navigate to the new locale path
        setTimeout(() => {
            router.refresh()
        }, 300);
    };

    return (
        

        <React.Fragment>
            <div onClick={() => setIsOpen(true)} className="bg-[#FFF8E1] h-9 w-9 rounded-md flex items-center justify-center cursor-pointer">
                {/* Language Switch Button */}
                <button>
                    <Image
                        src={"/multiLangIcon.svg"}
                        alt='multiLang'
                        width={22}
                        height={22}
                    />
                </button>

                {/* Language Switcher Popup */}


                {/* <div
                className={`fixed top-0 right-0 h-screen w-64 bg-white shadow-lg transform transition-transform duration-300 z-40 ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between p-4 border-b border-gray">
                    <h2 className="text-lg font-bold">{t('name')}</h2>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-gray-500 hover:text-gray-800"
                    >
                        ✕
                    </button>
                </div>
                <ul className="p-4 space-y-4">
                    {languages.map((lang) => (
                        <li key={lang.code} className="flex items-center space-x-3">
                            <input
                                type="radio"
                                id={lang.code}
                                checked={languageNameCookie === lang.code}
                                name="language"
                                className="w-4 h-4 cursor-pointer"
                                onChange={() => handleLanguageChange(lang.code)}
                            />
                            <label
                                htmlFor={lang.code}
                                className="text-gray-800 cursor-pointer"
                            >
                                {lang.name}
                            </label>
                        </li>
                    ))}
                </ul>
            </div> */}

                {/* Overlay */}
                {/* {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-30 z-30"
                    onClick={() => setIsOpen(false)}
                ></div>
            )} */}
            </div>
            <Modal show={isOpen}>
                <LanguageSelector onClose={() => setIsOpen(false)} />
            </Modal>
        </React.Fragment>
    );
}
