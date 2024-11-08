'use client';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Import Toastify CSS

const ToastProvider = () => {
    return (
        <ToastContainer
            position="top-right"
            autoClose={5000} // auto close after 5 seconds
            hideProgressBar={false} // Show the progress bar
            closeOnClick
            pauseOnHover
        />
    );
};

export default ToastProvider;
