import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "./ui/button";
import Image from "next/image";

interface Props {
    isDark: boolean;
    switchTheme: () => void;
};

function Navbar({ isDark, switchTheme }: Props) {
    return (
        <header className="fixed left-1/12 w-10/12 mt-4 rounded-3xl px-10 py-2 shadow-xs dark:border-b dark:border-gray-500/20 flex justify-between items-center">
            <Image width={30} height={30} alt="logo" src={"/logo.png"} />
            <div>
                <Button variant={"ghost"} onClick={switchTheme}>
                    {isDark ? <SunIcon size={30} strokeWidth={1.3} /> :
                        <MoonIcon size={30} strokeWidth={1.3} />}
                </Button>
            </div>
        </header>
    );
};

export default Navbar;