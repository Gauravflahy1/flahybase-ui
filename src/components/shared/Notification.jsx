"use client";

import { useState } from "react";
import Image from "next/image";

export default function Notification() {
    const [isOpen, setIsOpen] = useState(false);
    // TODO  
    
    const notifications = ['Notification 1', 'Notification 2']

    return (
        <div className="bg-[#FFF8E1] h-9 w-9 rounded-md flex items-center justify-center cursor-pointer">
            {/* Switch Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="bg-[#D8E8D4] h-9 w-9 rounded-md flex items-center justify-center cursor-pointer">
                    <Image src={"/bellIcon.svg"} alt="bell" width={17} height={21} />
                </span>
            </button>

            {/* Notification Drawer */}
            <div
                className={`fixed top-0 right-0 h-screen w-64 bg-white shadow-lg transform transition-transform duration-300 z-40 ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-bold">Notification</h2>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-gray-500 hover:text-gray-800"
                    >
                        ✕
                    </button>
                </div>
                <ul className="p-4 space-y-4">
                    {notifications.map((notification) => (
                        <li key={notification} className="flex items-center space-x-3">
                            {notification}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-30 z-30"
                    onClick={() => setIsOpen(false)}
                ></div>
            )}
        </div>
    );
}
