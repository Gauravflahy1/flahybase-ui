"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { adminApiRoutes } from "@/api/apiRoutes";
import fetchWrapper from "@/api/fetchWrapper";
import { useTranslations } from "next-intl";

export default function Notification({ notificationData }) {
    const [isOpen, setIsOpen] = useState(false);
    const t = useTranslations('notification')

    const readNotifications = async () => await fetchWrapper(adminApiRoutes.readNotification)

    return (
        <div className="bg-[#FFF8E1] h-9 w-9 rounded-md flex items-center justify-center cursor-pointer">
            {/* Switch Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
            >
                <span onClick={readNotifications} className="bg-[#D8E8D4] h-9 w-9 rounded-md flex items-center justify-center cursor-pointer">
                    <Image src={"/bellIcon.svg"} alt="bell" width={17} height={21} />
                </span>
            </button>

            {/* Notification Drawer */}
            <div
                className={`fixed top-0 right-0 h-screen w-64 bg-white shadow-lg transform transition-transform duration-300 z-40 ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-bold">{t('title')}</h2>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-gray-500 hover:text-gray-800"
                    >
                        ✕
                    </button>
                </div>
                {notificationData?.length > 0 ? <div className="text-black">No Notifications</div> : <ul className="p-4 space-y-4">
                    {notificationData.map((notification, index) => (
                        <>
                            <li key={`notification-${index}`} className="text-black flex items-center space-x-3">
                                {notification?.title}
                            </li><li key={`notification-${index}`} className="text-black flex items-center space-x-3">
                                {notification?.body}
                            </li>
                        </>
                    ))}
                </ul>}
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
