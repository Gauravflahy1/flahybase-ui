import React from "react";
import Image from "next/image";

export const CompanyLogo = (props) => (
    <Image
      src='/flahybaseLogo.png'
      alt="Flahybase Logo"
      height={props.height || 100}
      width={props.width || 100}
    />
);
