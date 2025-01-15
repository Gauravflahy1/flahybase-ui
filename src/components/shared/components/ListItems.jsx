import React from 'react';

const ListItem = ({ items, dotColor, dotSize }) => {
  return (
    <ul className="space-y-2 mt-3 ">
      {items.map((item, index) => (
        <li key={index} className="flex items-baseline gap-3">
          <span
            className="rounded-full !min-w-[10px] h-[10px]"
            style={{
              backgroundColor: dotColor,
            }}
          ></span>
          <span className='text-left text-[#425563] text-[15px]'>{item}</span>
        </li>
      ))}
    </ul>
  );
};

export default ListItem;
