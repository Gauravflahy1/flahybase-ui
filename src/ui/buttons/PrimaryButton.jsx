export default function PrimaryButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className='h-[45.8px] bg-btnPrimaryBg text-white w-full rounded-md'>
      {children}
    </button>
  );
}
