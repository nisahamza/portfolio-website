import { FiHome } from "react-icons/fi";
import { PiCertificate } from "react-icons/pi";
import {
    LuChevronsLeftRight,
    LuBriefcaseBusiness,
    LuMail
} from "react-icons/lu";

export default function Sidebar() {
    return (
        <aside className="hidden md:flex fixed z-50 top-1/2 left-6 -translate-y-1/2 flex-col items-center bg-white/90 rounded-full border border-neutral-200 px-4 py-4">
            <ul className="flex flex-col items-center gap-10 pt-3 text-center">
                <li>
                    <a href="#hero" aria-label="Home">
                        <FiHome size={25} className="text-green-700 pointer-events-none" />
                    </a>
                </li>
                <li>
                    <a href="#skill" aria-label="Skills">
                        <LuChevronsLeftRight size={25} strokeWidth={2.5} className="text-green-700 pointer-events-none" />
                    </a>
                </li>
                <li>
                    <a href="#project" aria-label="Project">
                        <LuBriefcaseBusiness size={25} className="text-green-700 pointer-events-none" />
                    </a>
                </li>
                <li>
                    <a href="#learning-journey" aria-label="Learning Journey">
                        <PiCertificate size={25}  strokeWidth={4.5} className="text-green-700 pointer-events-none" />
                    </a>
                </li>
                <li>
                    <a href="#contact" aria-label="Contact">
                        <LuMail size={25} className="text-green-700 pointer-events-none" />
                    </a>
                </li>
            </ul>
        </aside>
    );
}
