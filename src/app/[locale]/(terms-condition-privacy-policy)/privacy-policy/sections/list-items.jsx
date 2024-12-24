import React from 'react';

const ListItem = ({ title, items }) => {
  return (
    <ul className="list-disc pl-6 text-gray-700 space-y-2">
      {items.map((content, index) => (
        <li key={`${title}-${index}`}>
          {content}
        </li>
      ))}
    </ul>
  );
};

export default ListItem;
