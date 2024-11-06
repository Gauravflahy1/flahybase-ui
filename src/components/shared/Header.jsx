// components/Header.js
export default function Header() {
  return (
    <header className='flex justify-end items-center p-4 bg-white shadow'>
      <div className='flex items-center gap-4'>
        <button className='bg-gray-200 p-2 rounded-full'>En</button>
        <span>Hello, John Doe</span>
        <button className='bg-gray-200 p-2 rounded-full'>🔔</button>
      </div>
    </header>
  );
}
