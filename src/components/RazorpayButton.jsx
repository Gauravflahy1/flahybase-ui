'use client'
import React from "react";

const RazorpayButton = ({ amount }) => {
    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async () => {
        const res = await loadRazorpayScript();
        console.log('res', res)
        if (!res) {
            alert("Razorpay SDK failed to load. Are you online?");
            return;
        }

        try {
            const options = {
                key: "rzp_test_RIYHb7sshpGfd7",
                amount: 1800000,
                currency: "INR",
                name: "Test Company",
                description: "Test Transaction",
                order_id: "order_RNIt9fhW8COz4o",
                handler: async function (response) {
                    console.log("response1212r", response)
                    //   Send response to server for verification
                    const res = await fetch("https://c2244670aa67.ngrok-free.app/verify-payment", {
                        method: "POST",
                        headers: { "Content-Type": "application/json",
                            "ngrok-skip-browser-warning": "69420",
                         },
                        body: JSON.stringify(response),
                    });

                    console.log('response1212', res)
                    alert(res);
                },
                prefill: {
                    name: "Jayant Singh",
                    email: "jayant@yopmail.com",
                    contact: "45698741251",
                    address: "address",
                    contact: "contact",
                    slug: "slug",
                },
                theme: { color: "#3399cc" },
            };

            const rzp = new (window).Razorpay(options);
            rzp.open();
        } catch (err) {
            console.error(err);
            alert("Payment failed. Try again.");
        }
    };

    return (
        <button
            onClick={handlePayment}
            className="px-4 py-2 bg-blue-600 text-white rounded-md"
        >
            Pay Now
        </button>
    );
};

export default RazorpayButton;