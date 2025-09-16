import React from "react";

const ClarityRequestModal = ({ setClarityRequest }) => {
    return (
        <>

            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                {/* Modal Box */}
                <div className="bg-[linear-gradient(134.94deg,rgba(255,246,202,0.7)_7.73%,rgba(238,232,189,0.7)_46.77%,rgba(97,188,183,0.56)_81.13%),linear-gradient(0deg,rgba(255,255,255,0.8),rgba(255,255,255,0.8))] w-[90%] max-w-md rounded-2xl shadow-xl lg:py-[36px] lg:px-[43px] p-5 relative">
                    {/* Close Button */}
                    <button
                        onClick={() => setClarityRequest(false)}
                        className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl "
                    >
                        ✕
                    </button>

                    {/* Title */}
                    <h2 className="lg:text-[32px] text-xl font-bold text-center mb-[32px]">
                        Request a Callback
                    </h2>

                    {/* Form */}
                    <form className="space-y-4">
                        <input
                            type="text"
                            placeholder="John Doe"
                            className="w-full px-4 py-2 border border-[#80808080] rounded-[5px] focus:ring-2 focus:ring-teal-500 outline-none h-[47px]"
                        />
                        <input
                            type="text"
                            placeholder="India"
                            className="w-full px-4 py-2 border border-[#80808080] rounded-[5px] focus:ring-2 focus:ring-teal-500 outline-none h-[47px]"
                        />
                        <input
                            type="tel"
                            placeholder="+91 9876543210"
                            className="w-full px-4 py-2 border border-[#80808080] rounded-[5px] focus:ring-2 focus:ring-teal-500 outline-none h-[47px]"
                        />
                        <input
                            type="text"
                            placeholder="2:00 PM - 4:00 PM"
                            className="w-full px-4 py-2 border border-[#80808080] rounded-[5px] focus:ring-2 focus:ring-teal-500 outline-none h-[47px]"
                        />

                        <button
                            type="submit"
                            className="w-full px-4 py-2 text-white font-semibold leading-none bg-[#2BAEA6] rounded-[5px] focus:ring-2 focus:ring-teal-500 outline-none h-[45px]"
                        >
                            Request a Callback
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default ClarityRequestModal;