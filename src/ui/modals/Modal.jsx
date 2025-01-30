import React from "react";

const Modal = ({ show, children }) => {
  if (!show) return null;

  return (
    <>
      {/* Modal backdrop */}
      <div className='fixed inset-0 bg-gray-500 bg-opacity-50 z-50'></div>

      {/* Modal content */}
      <div className='fixed top-0 right-0 left-0 bg-black bg-opacity-50 flex justify-center items-center w-full h-screen z-[999]'>
        <div className='relative bg-white p-6 rounded-lg shadow-lg w-[calc(100%-30px)] max-w-md'>
          {/* Modal content (children) */}
          <div>{children}</div>
        </div>
      </div>
    </>
  );
};

export default Modal;
