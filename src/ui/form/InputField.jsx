import React from "react";

const InputField = ({
  placeholder,
  name,
  type,
  value = "",
  label,
  onChange = () => {},
  onBlur = () => {},
}) => {
  return (
    <div>
      <label className="block text-sm font-medium">{label || name}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={`Enter ${placeholder ? placeholder : name}`}
        className="w-full border rounded-md px-3 py-2"
      />
    </div>
  );
};

export default InputField;
