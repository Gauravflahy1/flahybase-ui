import Image from "next/image";

export default function LoginPage() {
  const currentYear = new Date().getFullYear();
  return (
    <div className='flex h-screen'>
      <div className='flex-1 flex items-center justify-center bg-gray-100'>
        <Image
          src='/path-to-your-image.jpg' // Replace with your actual image path
          alt='Login Illustration'
          width={600}
          height={600}
        />
      </div>
      <div className='flex-1 flex flex-col justify-center items-center'>
        <h1 className='text-2xl font-bold mb-4'>Welcome to</h1>
        <div className='flex items-center mb-8'>
          <Image
            src='/logo.svg'
            alt='Logo'
            width={50}
            height={50}
          />
          <h2 className='ml-2 text-2xl font-bold'>FLAHYBASE</h2>
        </div>
        <input
          type='email'
          placeholder='Enter User Email'
          className='border rounded mb-4 p-2 w-64'
        />
        <input
          type='password'
          placeholder='Enter Password'
          className='border rounded mb-4 p-2 w-64'
        />
        <button className='bg-black text-white py-2 px-8 rounded w-64'>
          Login
        </button>
      </div>
      <footer className='absolute bottom-4 w-full text-center text-gray-500 text-sm'>
        {currentYear} © Flahybase. All Rights Reserved
      </footer>
    </div>
  );
}
