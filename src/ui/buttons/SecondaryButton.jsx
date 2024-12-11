export default function SecondaryButton({ type, onClick, children, ...props }) {
  return (
    <button
      onClick={onClick}
      type={type || "button"} // Default to "button" if no type is specified
      className='h-[44px] bg-btnSecondaryBg text-white w-full rounded-md'>
      {children}
    </button>
  );
}
