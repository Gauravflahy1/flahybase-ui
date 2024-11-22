export default function PrimaryButton({
  children,
  onClick,
  bgColour,
  type,
  disabled,
}) {
  const background = bgColour || "bg-btnPrimaryBg";
  return (
    <button
      // disabled={disabled ? false : true}
      type={type || "button"}
      onClick={onClick}
      className={`h-[45.8px] ${background} px-5 whitespace-nowrap w-full text-white rounded-md hover:bg-darkGreen flex items-center gap-2 justify-center"`}
    >
      {children}
    </button>
  );
}
