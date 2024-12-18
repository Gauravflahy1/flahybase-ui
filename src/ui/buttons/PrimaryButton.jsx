export default function PrimaryButton({ children, onClick, bgColour, type, disabled=false }) {
  const background = bgColour || "bg-btnPrimaryBg";
  const hoverEffect = bgColour === "white"
    ? "hover:bg-gray-300 text-gray-800"
    : "hover:bg-darkGreen text-white";
    const textColor = bgColour === "white" ? "text-primary" : "text-white"
    
  return (
    <button
      type={type || "button"}
      onClick={onClick}
      disabled={disabled}
      className={`h-[45.8px] ${background} px-5 whitespace-nowrap font-medium w-full ${textColor} rounded-md ${hoverEffect} ${disabled ?  "cursor-not-allowed": ""}`}
    >
      {children}
    </button>
  );
}
