export default function PrimaryButton({ children, onClick, bgColour }) {
  const background = bgColour || "bg-btnPrimaryBg";
  return (
    <button
      onClick={onClick}
      className={`h-[45.8px] ${background} text-white w-full rounded-md`}>
      {children}
    </button>
  );
}
