import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";

const Select = ({
  label = "Select an option",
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
      <label htmlFor={name} className="block text-sm font-medium text-lightBlack pb-2">
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        className="appearance-none appearance-none font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none cursor-pointer p-2.5 cursor-pointer"
      >
        <option value="" disabled>
          {`${t('selectText')} ${label}`}
        </option>
        {options?.map((option, index) => (
          <option value={option.value} key={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {/* Dropdown arrow */}
      <div className="absolute inset-y-0 right-0 top-4 flex items-center pr-2 pointer-events-none top-[26px]">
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
