import React from 'react';

const ListItem = ({ items, dotColor, dotSize }) => {
  return (
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={index} className="flex items-center space-x-2">
          <span
            className="rounded-full"
            style={{
              backgroundColor: dotColor,
              width: dotSize,
              height: dotSize,
            }}
          ></span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};

export default ListItem;
