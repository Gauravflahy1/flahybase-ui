import eyeClosedIcon from "@/ui/icons/eyeClosedIcon.svg";
import eyeOpenIcon from "@/ui/icons/eyeOpenIcon.svg";
import Image from "next/image";

export const PasswordVisibilityToggle = ({ onClick, isVisible = false }) => (
    <span onClick={onClick} className="p-3 cursor-pointer border-textGray">
        <Image
            src={isVisible ? eyeOpenIcon : eyeClosedIcon}
            alt="Toggle Password Visibility"
            width={18}
            height={18}
        />
    </span>
);