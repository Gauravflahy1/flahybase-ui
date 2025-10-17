import React from 'react';
import OrderSummary from '../OrderSummary';
import { ToastContainer } from 'react-toastify';

const CheckoutLayout = ({ children, product }) => {
    return (
        <>
            <ToastContainer />
            <div className='bg-[#fff] w-full border-t-[2px] border-[#80808033] relative card-form-clarity'>
                <div className='lg:absolute bg-[#FEFAE5] w-[50%] top-0 right-0 h-full'></div>
                <div className='mx-auto lg:container new-conatiner-form-layout'>
                    {product ? <div className='grid md:grid-cols-2 grid-cols-1 h-full'>
                        <div className='pt-6 md:order-1 order-2 lg:min-h-[calc(100vh-234px)] max-h-full xl:px-0 px-[20px] pb-5'>
                            {children}
                        </div>
                        <div className='md:order-2 order-1 h-full lg:min-h-[calc(100vh-234px)] max-h-full'>
                            <OrderSummary product={product} />
                        </div>
                    </div> : <div className='grid grid-cols-2 gap-4 p-4 h-[84vh]'></div>}
                </div>
                {/* <div className='fixed bg-[bg-[#FEFAE5] w-[50%] top-0 right-0 min-h-[100vh] z-1'></div> */}
            </div>
        </>
    );
};

export default CheckoutLayout;
