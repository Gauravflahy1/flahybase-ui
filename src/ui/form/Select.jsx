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
      <label htmlFor={name} className="block text-sm font-medium text-gray-500">
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        className="appearance-none border border-gray-300 text-gray-900 text-sm rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 cursor-pointer"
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
      <div className="absolute inset-y-0 right-0 top-4 flex items-center pr-2 pointer-events-none">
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
