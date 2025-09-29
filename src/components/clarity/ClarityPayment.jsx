"use client";
import Modal from "@/ui/modals/Modal";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import ClarityRequestModal from "./ClarityRequestModal";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { fetchProductDetails } from "@/api/fetchProductDetails";

const cardsIcons = [
    { id: 1, src: "/clarity/visa-logo.png", alt: "visa" },
    { id: 2, src: "/clarity/Mastercard.png", alt: "Mastercard" },
    { id: 3, src: "/clarity/AMEX.png", alt: "AMEX" },
    { id: 4, src: "/clarity/GooglePay.png", alt: "GooglePay" },
    { id: 5, src: "/clarity/ApplePay.png", alt: "ApplePay" },
    { id: 6, src: "/clarity/upi.png", alt: "UPI" },
    { id: 7, src: "/clarity/bank.png", alt: "bank" },
];

const ProductCard = ({ product }) => {
    const [clarityRequestModal, setClarityRequest] = useState(false);
    const pathname = usePathname();
    const [productDetails, setProduct] = useState(null);

    useEffect(() => {
        fetchProductDetails({
            setProduct,
        });
    }, []);

    return (
        <div className="max-w-full">
            <h2 className="lg:text-[40px] text-[30px] lg:leading-[38px] lg:mb-[10px] font-bold text-blck">
                {productDetails?.name}
            </h2>
            <p className="lg:text-[25px] font-medium leading-[30px] text-black lg:mb-[13px]">
                {productDetails?.description}
            </p>
            <p className="lg:text-[25px] leading-[38px] font-bold">
                INR  {" "}
                {((productDetails?.amount/100) / 1.18).toFixed(2)}
              
            </p>
            <p className="text-[20px] leading-[30px] font-medium text-black">
                Free India Shipping
            </p>

            {/* Quantity + Order button */}
            <div className="flex items-center gap-3 mt-5">
                <Link
                    href={`${pathname}/checkout`}
                    className="bg-[#2BAEA6] h-[45px] text-white font-semibold lg:text-lg px-4 py-2 rounded-[8px] md:w-[50%] w-full text-center"
                >
                    Order Now
                </Link>
            </div>

            {/* Payment icons */}
            <div className="flex gap-[6px] mt-4 mb-5 justify-start">
                {cardsIcons.map((icon) => (
                    <div
                        key={icon.id}
                        className={`border-[1.3px] border-[#D9D9D9] rounded-[8px] flex items-center justify-center w-[56.33px] h-[38.63px] shadow-[0px_0px_20px_0px_#00000012]
              ${icon.id === 3 ? "bg-[#1F72CD]" : "bg-white"}`}
                    >
                        <Image
                            src={icon.src}
                            alt={icon.alt}
                            width={icon.id === 7 ? 20 : 40}
                            height={icon.id === 7 ? 20 : 40}
                            className="object-contain"
                        />
                    </div>
                ))}
            </div>

            {/* Features */}
            <ul className="mt-4 space-y-4 lg:text-lg text-base text-black font-medium lg:leading-[24px] leading-[21px] lg:pr-[50px]">
                {product.features.map((feature, idx) => (
                    <li
                        key={idx}
                        className="relative flex items-start gap-[10px] before:content-[''] before:w-[17px] before:h-[17px] before:rounded-full before:shrink-0 
              before:bg-[linear-gradient(138.17deg,rgba(255,246,202,0.7)_-89.86%,rgba(238,232,189,0.7)_-4.94%,rgba(169,211,186,0.7)_5.55%,rgba(97,188,183,0.7)_69.81%),linear-gradient(0deg,rgba(255,255,255,0.4),rgba(255,255,255,0.4))] lg:before:mt-[5px] sm:before:mt-0  before:mt-[5px]"
                    >
                        {feature}
                    </li>
                ))}
            </ul>

            {/* Callback Button */}
            <div className="lg:pr-[30px]">
                <button
                    onClick={() => setClarityRequest(true)}
                    className="mt-6 w-full bg-[#2BAEA6] text-white py-2 h-[45px] rounded-[8px] font-semibold lg:text-lg "
                >
                    Request a Callback
                </button>
            </div>
            <Modal show={clarityRequestModal}>
                <ClarityRequestModal setClarityRequest={setClarityRequest} />
            </Modal>
        </div>
    );
};

const ProductList = ({ product }) => {
    return <ProductCard key={product.id} product={product} />;
};

export default ProductList;
