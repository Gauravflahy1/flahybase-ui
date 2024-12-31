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
  renderProps, // Render props for custom content like icons or additional buttons
  ...otherProps
}) => {
  return (
    <div>
      {label && <label className="block text-sm font-medium text-lightBlack pb-2">
        {label}
      </label>}
      <div className="relative">
        <input
          type={type}
          name={name}
          value={value || ""}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={`${placeholder ? placeholder : label}`}
          className={`font-medium text-sm border py-[10px] px-3 rounded min-w-[calc(100%-30px)] w-full h-[44px] min-h-[44px] border-inputBorder text-lightBlack focus:outline-none ${disabled
              ? "bg-[#efefef] border-[#efefef] text-gray-300 cursor-not-allowed"
              : "bg-white border-inputBorder"
            } `}
          disabled={disabled}
          {...otherProps}
        />
        {/* If renderProps is provided, render it (i.e., icon or button) */}
        {renderProps && (
          <div className="absolute right-0 top-0 flex items-center space-x-2">
            {renderProps()}
          </div>
        )}
      </div>
      {error && touched && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
};

export default InputField;
