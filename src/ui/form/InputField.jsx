import React from "react";

const InputField = ({placeholder, name, type }) => {
  return (
    <div>
      <label className='block text-sm font-medium'>{name}</label>
      <input
        type={type}
        placeholder={`Enter ${placeholder ? placeholder: name}`}
        className='w-full border rounded-md px-3 py-2'
      />
    </div>
  );
};

export default InputField;
