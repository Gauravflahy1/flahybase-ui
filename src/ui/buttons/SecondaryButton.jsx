export default function SecondaryButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className='h-[45.8px] bg-btnSecondaryBg text-white w-full rounded-md'>
      {children}
    </button>
  );
}
