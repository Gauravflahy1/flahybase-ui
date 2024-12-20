import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { defaultLocale, languages } from "@/utils/constants";
import CloseModalButton from "../CloseModal";

export default function LanguageSelector({ onClose }) {
    const languageNameCookie = getCookieInClient("NEXT_LOCALE");
    const [selectedLanguage, setSelectedLanguage] = useState(languageNameCookie || defaultLocale);
    const router = useRouter()
    const pathname = usePathname();
    const t = useTranslations('LanguageSwitch')

    const handleLanguageChange = (languageCode) => setSelectedLanguage(languageCode);

    const handleSubmit = (langugaeCode) => {
        const [, currentLocale, ...restPath] = pathname.split("/");
        const newPath = `/${langugaeCode}/${restPath.join("/")}`;
        router.push(newPath);
        setTimeout(() => router.refresh(), 300);
    };

    return (
        <div>
            <div className="flex items-center max-w-[771px]">
                <h2 className="text-lg text-center w-[95%] font-medium text-[34px] leading-[43.88px]">{t("title")}</h2>
                <CloseModalButton onClose={onClose} />
            </div>
            <div className="space-y-2 flex flex-wrap gap-4 items-center p-8">
                {languages.map((language) => (
                    <label key={language.code} className={`w-[101px] flex items-center space-x-2 text-xl ${selectedLanguage === language.code ? "font-semibold" : ""}`}>
                        <input
                            type="radio"
                            name="language"
                            value={language.code}
                            checked={selectedLanguage === language.code}
                            onChange={() => handleLanguageChange(language.code)}
                            className="form-radio text-blue-600"
                        />
                        <span>{language.name}</span>
                    </label>
                ))}
            </div>
            <button
                onClick={() => handleSubmit(selectedLanguage)}
                className={`bg-[#2CAEA6] text-white font-semibold p-2 rounded-md hover:bg-darkGreen hover:text-white w-[183px]`}
            >
                {t("proceed")}
            </button>
        </div>
    );
}
