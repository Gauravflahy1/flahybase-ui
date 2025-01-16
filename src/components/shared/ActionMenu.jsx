import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";

const ActionMenu = ({ children, menuTypeOf = 'admin' }) => {
  const [isMenuVisible, setMenuVisible] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const handleMenuToggle = () => {
    setMenuVisible((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target) && !buttonRef.current.contains(event.target)) {
        setMenuVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div style={{ position: "relative" }}>
      {/* Action button (3 dots) */}
      <div className="flex justify-center">
        <Image
          ref={buttonRef}
          onClick={handleMenuToggle}
          height={5}
          width={5}
          src="/images/action-dots-icon.svg"
          alt="action icon"
          className="cursor-pointer three-dots-image"
        />
      </div>

      {/* Dropdown menu */}
      {isMenuVisible && (
        <div
          ref={menuRef}
          style={{
            position: "absolute",
            top: "30px", // Positions the menu above the button
            left:`${menuTypeOf == 'user' ? '-100px': "-10px"}`, // Aligns the menu horizontally with the button
            marginBottom: "10px", // Adds spacing between the button and the dropdown
            background: "white",
            border: "1px solid #ccc",
            borderRadius: "4px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
            zIndex: 1000,
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default ActionMenu;
