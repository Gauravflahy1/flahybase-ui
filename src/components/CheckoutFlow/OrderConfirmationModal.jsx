"use client";
import Modal from "@/ui/modals/Modal";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React from "react";

const OrderConfirmationModal = ({ show, onClose }) => {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");
  return (
    <Modal show={show} onClose={onClose}>
      <div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-black text-2xl font-semibold"
        >
          ×
        </button>
        <h2 className="text-lg lg:text-xl font-semibold mb-4 text-center">
          Thank You For Your Purchase!
        </h2>

        <div className="flex justify-center mb-4">
          <Image
            src="/clarity/clarity-banner-1.webp"
            alt="Product"
            width={70}
            height={90}
            className="rounded"
          />
        </div>

        <p className="text-xl font-semibold mb-6 text-center">
          Order Confirmed
        </p>

        <p className="text-lg font-semibold mb-4 text-center">
          Order ID: #{orderId}
        </p>

        <button
          onClick={() => {
            window.location.replace("/en/user/auth/login");
          }}
          className="bg-[#2BAEA6] text-white font-semibold py-2 px-4 rounded w-full text-base"
        >
          Login to Your Account
        </button>
      </div>
    </Modal>
  );
};

export default OrderConfirmationModal;
