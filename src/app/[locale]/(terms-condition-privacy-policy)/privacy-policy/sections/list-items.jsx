import React from 'react';

const ListItem = ({ title, items, listType = 'disc' }) => {
  // for dynnamic the li type
  const listTypeClass = `list-${listType}`;

  return (
    <ul className={`${listTypeClass} pl-6 text-gray-700 space-y-2`}>
      {items.map((content, index) => (
        <li key={`${title}-${index}`}>
          {content}
        </li>
      ))}
    </ul>
  );
};

export default ListItem;
