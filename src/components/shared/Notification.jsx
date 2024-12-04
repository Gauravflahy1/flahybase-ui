"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { notifications } from "@/api/apiRoutes";
import fetchWrapper from "@/api/fetchWrapper";
import { useTranslations } from "next-intl";

export default function Notification({
  notificationData,
  unreadCount,
  setUnreadCount,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("notification");

  const readNotifications = async () => {
    try {
      await fetchWrapper(notifications.readNotification);
      setUnreadCount(0);
    } catch (e) {
      console.log({ e });
    }
  };

  return (
    <div className="relative bg-[#FFF8E1] h-9 w-9 rounded-md flex items-center justify-center cursor-pointer">
      {/* Switch Button */}
      <button onClick={() => setIsOpen(!isOpen)}>
        <span
          onClick={readNotifications}
          className="bg-[#D8E8D4] h-9 w-9 rounded-md flex items-center justify-center cursor-pointer"
        >
          <Image src={"/bellIcon.svg"} alt="bell" width={17} height={21} />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-3 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </span>
      </button>

      {/* Notification Drawer */}
      <div
        className={`fixed top-0 right-0 h-screen w-full sm:w-96 bg-white shadow-lg transform transition-transform duration-300 z-40 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b-2 border-primary bg-gray-100">
          <h2 className="text-lg font-bold text-gray-800">{t("title")}</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-500 hover:text-gray-800 focus:outline-none"
          >
            ✕
          </button>
        </div>

        {/* Notification List */}
        <ul className="p-4 space-y-4 overflow-y-auto h-[calc(100%-4rem)]">
          {notificationData.length > 0 ? (
            notificationData.map((notification, index) => (
              <li
                key={`notification-${index}`}
                className="flex items-start bg-gray-50 p-3 rounded-lg shadow-sm border border-lightGray"
              >
                <div className="ml-3 flex-1">
                  {/* Notification Title */}
                  <h4 className="font-semibold text-gray-800">
                    {notification?.title}
                  </h4>
                  {/* Notification Body */}
                  <p className="text-sm text-gray-600">{notification?.body}</p>
                  {/* Notification Date */}
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(notification?.createdAt).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    )}
                  </p>
                </div>
              </li>
            ))
          ) : (
            <li className="text-gray-500 text-center p-4">
              {"No notification yet."}
            </li>
          )}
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
