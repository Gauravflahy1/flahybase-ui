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
      <label className="block text-sm font-medium">{label || placeholder || name}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={`Enter ${placeholder ? placeholder : name}`}
        className="w-full border rounded-md px-3 py-2"
        disabled={disabled}
      />
      {error && touched && (
        <p className="text-sm text-red-500 mt-1">{error}</p>
      )}
    </div>
  );
};

export default InputField;
