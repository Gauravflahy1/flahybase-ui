export default function TertiaryButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className='h-[45.8px] text-btnPrimaryBg border border-btnPrimaryBg w-full rounded-md'>
      {children}
    </button>
  );
}
