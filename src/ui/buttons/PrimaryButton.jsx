export default function PrimaryButton({ children, onClick, bgColour }) {
  const background = bgColour || "bg-btnPrimaryBg";
  return (
    <button
    type="submit"
      onClick={onClick}
      className={`h-[45.8px] ${background} w-full sm:min-w-[180px] text-white w-full rounded-md hover:bg-darkGreen`}>
      {children}
    </button>
  );
}
