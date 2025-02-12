import React, { useEffect } from "react";

const Modal = ({ show, children, background = "white", isRegisterModal = false }) => {
  useEffect(() => {
    if (show) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [show]);

  if (!show) return null;

  return (
    <>
      <div className='fixed inset-0 bg-gray-500 bg-opacity-50 z-50'></div>

      <div className='fixed top-0 right-0 left-0 bg-black bg-opacity-50 flex justify-center items-center w-full h-screen z-[999]'>
        <div className={`relative bg-${background} rounded-lg shadow-lg ${isRegisterModal ? "lg:w-[800px] md:w-[600px] w-[calc(100%-30px)]  p-4 pr-[5px]" : "w-[calc(100%-30px)] max-w-md p-6"}`}>
          <div>{children}</div>
        </div>
      </div>
    </>
  );
};

export default Modal;
