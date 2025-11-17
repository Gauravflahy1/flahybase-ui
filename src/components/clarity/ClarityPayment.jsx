"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import Modal from "@/ui/modals/Modal";
import ClarityRequestModal from "./ClarityRequestModal";
import { fetchProductDetails } from "@/api/fetchProductDetails";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";

const paymentIcons = [
  { id: 1, src: "/clarity/visa-logo.png", alt: "Visa" },
  { id: 2, src: "/clarity/Mastercard.png", alt: "Mastercard" },
  { id: 3, src: "/clarity/AMEX.png", alt: "AMEX", bg: "#1F72CD" },
  { id: 4, src: "/clarity/GooglePay.png", alt: "Google Pay" },
  { id: 5, src: "/clarity/ApplePay.png", alt: "Apple Pay" },
  { id: 6, src: "/clarity/upi.png", alt: "UPI" },
  { id: 7, src: "/clarity/bank.png", alt: "Bank", size: 20 },
];

const ProductCard = ({ product }) => {
  const [clarityRequestModal, setClarityRequestModal] = useState(false);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [buttonLoading, setButtonLoading] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const loadProductDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        await fetchProductDetails({ setProduct: setDetails });
      } catch (err) {
        console.error("Failed to load product details:", err);
        setError("Failed to load product details");
      } finally {
        setLoading(false);
      }
    };

    loadProductDetails();
  }, [pathname]);

  const price = details
    ? (details?.product_amount / 100).toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
    : "0";

  const handleOrderNow = () => {
    setButtonLoading(true);
    router.push(`${pathname}/checkout`);
  };

  if (loading) {
    return (
      <div className="max-w-full text-center">
        <CircularProgressLoader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-full">
        <div className="text-red-500 mb-4">{error}</div>
        <ProductCard product={product} />
      </div>
    );
  }

  return (
    <div className="max-w-full">
      {details && (
        <div>
          <h2 className="text-[30px] lg:text-[40px] font-bold text-black mb-2">
            {details?.name}
          </h2>
          <p className="text-[25px] font-medium text-black mb-3">
            {details?.description}
          </p>
          <p className="text-[25px] text-black">INR {price}</p>
          <p className="text-[20px] font-medium text-black">Free India Shipping</p>

          <div className="flex flex-col gap-3 mt-5">
            <button
              onClick={handleOrderNow}
              className="bg-[#2BAEA6] text-white px-4 py-2 rounded-[8px] text-center w-full md:w-[50%] font-semibold text-lg h-[45px] flex items-center justify-center gap-2"
              disabled={buttonLoading}
            >
              {buttonLoading ? <CircularProgressLoader size={20} /> : "Order Now"}
            </button>

            {/* Payment Icons */}
            <div className="flex gap-2 mt-4 mb-5">
              {paymentIcons.map(({ id, src, alt, bg, size = 40 }) => (
                <div
                  key={id}
                  className={`w-[56px] h-[39px] flex items-center justify-center border border-[#D9D9D9] rounded-[8px] shadow-[0_0_20px_0_#00000012] ${
                    bg ? `bg-[#1F72CD]` : "bg-white"
                  }`}
                >
                  {src ? (
                    <Image
                      src={src}
                      alt={alt}
                      width={size || 40}
                      height={size || 40}
                      className="object-contain"
                    />
                  ) : (
                    <div className="w-[40px] h-[40px] bg-gray-200" />
                  )}
                </div>
              ))}
            </div>

            {/* Features List */}
            <ul className="mt-4 space-y-4 text-base lg:text-lg font-medium text-black leading-[21px] lg:leading-[24px] pr-4 lg:pr-[50px]">
              {Array.isArray(product.features) && product.features.length > 0 ? (
                product.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 relative before:content-[''] before:w-[17px] before:h-[17px] before:rounded-full before:bg-[linear-gradient(138.17deg,rgba(255,246,202,0.7)_-89.86%,rgba(238,232,189,0.7)_-4.94%,rgba(169,211,186,0.7)_5.55%,rgba(97,188,183,0.7)_69.81%),linear-gradient(0deg,rgba(255,255,255,0.4),rgba(255,255,255,0.4))] before:shrink-0 before:mt-[5px]"
                  >
                    {feature}
                  </li>
                ))
              ) : (
                <li>No features available.</li>
              )}
            </ul>
          </div>
        </div>
      )}

      {/* Callback Button */}
      <div className="mt-6 lg:pr-[30px]">
        <button
          onClick={() => setClarityRequestModal(true)}
          className="w-full bg-[#2BAEA6] text-white py-2 h-[45px] rounded-[8px] font-semibold lg:text-lg"
        >
          Request a Callback
        </button>
      </div>

      <Modal show={clarityRequestModal}>
        <ClarityRequestModal onClose={() => setClarityRequestModal(false)} />
      </Modal>
    </div>
  );
};

export default function ProductList({ product }) {
  return <ProductCard product={product} />;
}
