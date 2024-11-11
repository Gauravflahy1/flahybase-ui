export default function SecondaryButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className='h-[42px] bg-btnSecondaryBg text-white w-full rounded-md'>
      {children}
    </button>
  );
}
