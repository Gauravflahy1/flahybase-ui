import Image from "next/image";

export default function OTPVerification() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-[url("/bg_img.png")] bg-cover bg-center bg-no-repeat'>
      <div className='w-full max-w-md rounded-lg shadow-lg p-6 bg-white/90 backdrop-blur-md'>
        <div className='text-center mb-6'>
          <Image
            width={50}
            height={50}
            src='/flahybaseIcon.png'
            alt='Logo'
            className='mx-auto w-20'
          />
          <h2 className='text-2xl font-bold'>
            Welcome to the Patient Dashboard
          </h2>
          <p className='text-gray-600'>
            Please enter the verification code sent to your Phone Number
          </p>
        </div>
        <form className='space-y-4'>
          <div>
            <input
              type='text'
              placeholder='Enter OTP'
              className='input-field'
            />
          </div>
          <div className='flex justify-between items-center'>
            <button className='btn-primary w-full'>Login</button>
          </div>
          <p className='text-right text-sm text-blue-600 cursor-pointer'>
            Resend OTP
          </p>
        </form>
      </div>
    </div>
  );
}
