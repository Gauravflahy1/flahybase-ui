import { paymentSlugs } from "@/utils/constants";
import fetchWrapper from "./fetchWrapper";
import { paymentRoutes } from "@/utils/routes";
import { toast } from "react-toastify";

export const fetchProductDetails = async ({ setProduct }) => {
  
  const matchedEntry = Object.values(paymentSlugs).find(entry =>
    window.location.pathname.includes(entry.slug)
  );

  if (matchedEntry) {
    const productName = matchedEntry.productId;

    try {
      const response = await fetchWrapper(`/product/${productName}`);
      const data = await response;
      setProduct(data);
      return data;
    } catch (error) {
      console.error('Error fetching product details:', error, matchedEntry.productId);
      toast.error('Error fetching product details');
      return null;
    }
  } else {
    toast.error('Product not found', matchedEntry.productId);
    toast.error('Error fetching product details');
    return null;
  }
};

export const initiateRazorpayPayment = async (
  product,
  userData,
  amount,
  name,
  onSuccess
) => {
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const res = await loadRazorpayScript();
  if (!res) {
    alert("Razorpay SDK failed to load. Are you online?");
    return;
  }

  try {
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
      amount,
      currency: "INR",
      name: name || "Flahy",
      description: "Transaction for flahy",
      order_id: product.id,
      handler: async function (response) {
        const verifyRes = await fetchWrapper(paymentRoutes.verifyPayment, {
          method: "POST",
          body: JSON.stringify(response),
        });

        const result = await verifyRes;

        if (!result.ok) {
          toast.error(result.message || "Payment failed. Try again.");
          return;
        }

        if (result.ok) {
          if (onSuccess) onSuccess(result?.data?.order_id);
        }
      },
      prefill: {
        name: `${userData?.first_name} ${userData?.last_name}`,
        email: userData?.email,
        contact: userData?.contact,
      },
      // theme: { color: "#3399cc" },

      modal: {
        ondismiss: function () {

          toast.error("Payment was cancelled.");
          fetchWrapper(`/cancel-payment`, {
            method: "POST",
            body: JSON.stringify({ razorpay_order_id: product.id }),
          });

        },
      },
      config: {
        display: {
          blocks: {
            banks: {
              name: "Netbanking",
              instruments: [
                { method: "netbanking" },
              ],
            },
          },
          sequence: ["block.highlighted", "upi", "netbanking", "card", "emi", "wallet", "paylater"], 
          preferences: {
            show_default_blocks: false,
          },
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  } catch (err) {
    toast.error("Payment failed. Try again.");
  }
};
