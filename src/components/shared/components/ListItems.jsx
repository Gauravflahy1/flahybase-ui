import React from 'react';

const ListItem = ({ items, dotColor, dotBgColor }) => {
  return (
    <ul className="space-y-2 mt-3 ">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3 ">
          <span className='mt-[7px] lg:mt-1 relative rounded-full lg:!min-w-[18px] lg:h-[18px] !min-w-[10px] h-[10px] z-10'
            style={{
              backgroundColor: dotBgColor ?? '#fd8c5870', 
            }}
          >
            <span
              className="rounded-full absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] lg:!min-w-[12px] lg:h-[12px] !min-w-[6px] h-[6px]"
              style={{
                backgroundColor: dotColor,
              }}
            ></span>
          </span>
          <span className='text-left text-[#425563] text-[16px] leading-[26px]'>{item}</span>
        </li>
      ))}
    </ul>
  );
};

export default ListItem;
