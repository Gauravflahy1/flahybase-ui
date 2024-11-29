import React from "react";

const InputField = ({
  placeholder,
  name,
  type,
  value = "",
  label,
  disabled = false,
  error = "",
  touched = false,
  onChange = () => { },
  onBlur = () => { },
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-lightBlack pb-2">{label || placeholder || name}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={`Enter ${placeholder ? placeholder : name}`}
        className="font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none"
        disabled={disabled}
      />
      {error && touched && (
        <p className="text-sm text-red-500 mt-1">{error}</p>
      )}
    </div>
  );
};

export default InputField;
