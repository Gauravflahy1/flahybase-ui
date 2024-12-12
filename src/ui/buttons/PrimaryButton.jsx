export default function PrimaryButton({ children, onClick, bgColour, type, disabled=false }) {
  const background = bgColour || "bg-btnPrimaryBg";
  return (
    <button
      type={type || "button"}
      onClick={onClick}
      disabled={disabled}
      className={`h-[45.8px] ${background} px-5 whitespace-nowrap w-full text-white rounded-md hover:bg-darkGreen ${disabled ?  "cursor-not-allowed": ""}`}
    >
      {children}
    </button>
  );
}
