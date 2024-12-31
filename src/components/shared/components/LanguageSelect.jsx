import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { defaultLocale, languages } from "@/utils/constants";
import CloseModalButton from "../CloseModal";
import InputField from "@/ui/form/InputField";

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
        <div className="fixed inset-0 flex items-center justify-center p-4 bg-black bg-opacity-30">
            <div className="bg-white rounded-lg w-full max-w-[651px] shadow-lg max-h-[90vh] overflow-y-auto">
                <div className="pb-4">
                    <div className="flex items-center p-4 border-b-2 border-gray">
                        <h2 className="text-xl sm:text-3xl text-center w-[95%] font-semibold leading-[43.88px]">{t("title")}</h2>
                        <CloseModalButton onClose={onClose} />
                    </div>
                    <div className="space-y-2 flex flex-wrap gap-1 sm:gap-4 items-center justify-center p-2 sm:p-8">
                        {languages.map((language) => (
                            <label key={language.code} className={`w-[110px] sm:w-[155px] flex items-center space-x-2 text-xl sm:text-2xl ${selectedLanguage === language.code ? "font-bold" : "font-medium"}`}>
                                <InputField
                                    type="radio"
                                    name="language"
                                    value={language.code}
                                    checked={selectedLanguage === language.code}
                                    onChange={() => handleLanguageChange(language.code)}
                                    className="w-4 h-4 text-black checked:bg-black"
                                />
                                <span>{language.name}</span>
                            </label>
                        ))}
                    </div>
                    <div className="flex justify-center">
                        <button
                            onClick={() => handleSubmit(selectedLanguage)}
                            className={`bg-[#2CAEA6] text-white font-semibold p-2 rounded-md hover:bg-darkGreen hover:text-white w-[183px]`}
                        >
                            {t("proceed")}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
