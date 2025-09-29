import React from 'react';
import OrderSummary from '../OrderSummary';

const CheckoutLayout = ({ children, product, totalAmount }) => {
    return (
        <>
       {product ?  <div className='grid grid-cols-2 gap-4 p-4 h-[84vh]'>
            <div className='col-span-1'>
                {children}
            </div>
            <div className='col-span-1'>
                <OrderSummary product={product} totalAmount={totalAmount} />
            </div>
        </div> : <div className='grid grid-cols-2 gap-4 p-4 h-[84vh]'></div>}
        </>
    );
};

export default CheckoutLayout;
