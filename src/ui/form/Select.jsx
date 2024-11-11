import React from "react";

const Select = ({ label, options }) => {
  return (
    <form class='max-w-sm w-full mx-auto'>
      <label
        for='countries'
        class='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>
        {label}
      </label>
      <select
        id='countries'
        class='bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 cursor-pointer'>
        <option selected>{label}</option>
        {options?.map((option) => {
          return (
            <option
              className='cursor-pointer'
              value={option}
              key={`option-${option}`}>
              {option}
            </option>
          );
        })}
      </select>
    </form>
  );
};

export default Select;
