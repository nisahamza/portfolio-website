import { FiHome } from "react-icons/fi";
import { PiCertificate } from "react-icons/pi";
import { LuChevronsLeftRight, LuBriefcaseBusiness, LuMail } from "react-icons/lu";

export default function MobileNavbar() {
    return(
        <nav className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 justify-around items-center bg-white/70 rounded-full border border-neutral-200 p-4">
            <ul className="flex flex-row items-center gap-10 text-center">
                <li>
                    <a href="#hero">
                        <FiHome size={25} className="text-green-700 pointer-events-none" />
                    </a>
                </li>
                <li>
                    <a href="#skill">
                        <LuChevronsLeftRight size={25} strokeWidth={2.5} className="text-green-700 pointer-events-none" />
                    </a>
                </li>
                <li>
                    <a href="#project">
                        <LuBriefcaseBusiness size={25} className="text-green-700 pointer-events-none" />
                    </a>
                </li>
                <li>
                    <a href="#learning-journey">
                        <PiCertificate size={25}  strokeWidth={4.5} className="text-green-700 pointer-events-none" />
                    </a>
                </li>
                <li>
                    <a href="#contact">
                        <LuMail size={25} className="text-green-700 pointer-events-none" />
                    </a>
                </li>
            </ul>
        </nav>
    )
}