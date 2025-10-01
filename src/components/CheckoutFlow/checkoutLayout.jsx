import React from 'react';
import OrderSummary from '../OrderSummary';
import { ToastContainer } from 'react-toastify';

const CheckoutLayout = ({ children, product, totalAmount }) => {
    return (
        <>
            <ToastContainer />
            {product ? <div className='grid md:grid-cols-2 grid-cols-1 min-h-[100vh] border-[2px] border-[#80808033] bg-[#fff]'>
                <div className='p-4 md:order-1 order-2'>
                    {children}
                </div>
                <div className='md:order-2 order-1'>
                    <OrderSummary product={product} totalAmount={totalAmount} />
                </div>
            </div> : <div className='grid grid-cols-2 gap-4 p-4 h-[84vh]'></div>}
        </>
    );
};

export default CheckoutLayout;
