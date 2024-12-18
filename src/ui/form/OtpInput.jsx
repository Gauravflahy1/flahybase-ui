import React, { useState, useRef } from "react";

const OTPInput = ({ length = 6, onChange }) => {
    const [otp, setOtp] = useState(Array(length).fill(""));
    const inputRefs = useRef([]);

    //handles set OTP input
    const handleChange = (value, index) => {
        if (!/^\d*$/.test(value)) return; // Allow only numbers
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        onChange(newOtp.join(""));

        if (value && index < length - 1) {
            inputRefs.current[index + 1].focus(); // Move to next input
        }
    };

    //handles backspace
    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace") {
            if (otp[index] === "" && index > 0) {
                inputRefs.current[index - 1].focus(); // Move to previous input
            }
        }
    };

    //when pasting otp in every input
    const handlePaste = (e) => {
        e.preventDefault();
        const pasteData = e.clipboardData.getData("text").slice(0, length);
        if (!/^\d+$/.test(pasteData)) return; // Allow only numeric data

        const newOtp = pasteData.split("").map((char, idx) => (idx < length ? char : ""));
        setOtp(newOtp);
        onChange(newOtp.join(""));

        const nextFocus = Math.min(pasteData.length, length);
        inputRefs.current[nextFocus - 1]?.focus();
    };

    return (
        <div className="flex justify-center gap-2 m-5">
            {otp.map((value, index) => (
                <input
                    key={index}
                    type="text"
                    maxLength={1}
                    value={value}
                    onChange={(e) => handleChange(e.target.value, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    ref={(el) => (inputRefs.current[index] = el)}
                    className="w-10 h-10 text-center border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
            ))}
        </div>
    );
};

export default OTPInput;
