import { capitalizeWord } from "@/utils";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";

const Select = ({
  label,
  options = [],
  name = "",
  value = "",
  disabled = false,
  error = "",
  touched = false,
  onChange = () => { },
  onBlur = () => { },
}) => {
  const t = useTranslations('common')
  return (
    <div className="relative">
      {label && <label htmlFor={name} className="block text-sm font-medium text-lightBlack pb-2">
        {label}
      </label>}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        className={`${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} bg-white appearance-none font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none p-2.5`}
      >
        <option value="" disabled>
         {label ? `${t('selectText')} ${label}` :`${capitalizeWord(name)}` }
        </option>
        {options?.map((option, index) => (
          <option value={option.value} key={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {/* Dropdown arrow */}
      <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none top-[26px] h-[44px]">
        <Image
          src="/images/select-dropdown-icon.svg"
          alt="Logo"
          width={15}
          height={15}
        />
      </div>
      {error && touched && (
        <p className="text-sm text-red-500 mt-1">{error}</p>
      )}
    </div>
  );
};

export default Select;
