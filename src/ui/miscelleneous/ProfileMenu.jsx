import { useTranslations } from "next-intl";
import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";

export default function ProfileMenu({ onLogout, onAccountSettings }) {
  const t = useTranslations('Header')
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleClickOutside = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className='relative'
      ref={menuRef}>
      <button
        onClick={toggleMenu}
        className='rounded-full bg-gray-100 hover:bg-gray-200 focus:outline-none'>
        <div className='flex shadow-md justify-between w-14 rounded-xl p-1'>
          <Image
            src={"/profileIcon.png"}
            alt='profile'
            width={25}
            height={25}
          />
          <Image
            src={"/setting.svg"}
            alt='settings'
            width={15}
            height={15}
          />
        </div>
      </button>

      {isOpen && (
        <div className='absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border'>
          <ul className='py-1'>
            <li>
              <button
                onClick={onAccountSettings}
                className='flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left'>
                <Image
                  src='/accountSettings.svg'
                  alt='Account Settings Icon'
                  width={20}
                  height={20}
                  className='mr-3'
                />
                {t('accountSettings')}
              </button>
            </li>
            <li>
              <button
                onClick={onLogout}
                className='flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left'>
                <Image
                  src='/logout.svg'
                  alt='Logout Icon'
                  width={20}
                  height={20}
                  className='mr-3'
                />
                
                {t('logout')}
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
