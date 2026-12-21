import { LuMail, LuInstagram } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import IconWrapper from "../ui/icon-wrapper.component";

export default function Footer() {
    return(
        <section id="footer" className="bg-porto-green-600">
            <div className="flex flex-row px-5 py-10 gap-20 ">
                <div className="border-r border-r-porto-secondary px-10">
                    <h1 className="text-3xl text-porto-neutral-200 text-start font-semibold">
                        Femilia Zahrotun Nisa
                    </h1>
                    <p className="text-xl font-medium text-porto-neutral-200">Software Developer</p>
                    <hr className="w-10 border-t-2 border-porto-neutral-200 mt-3"/>
                    <p className="text-xl font-light text-porto-neutral-200 py-3 ">
                        Building useful and impactful web solutions with modern technologies.
                    </p>

                    <div className="flex flex-row gap-5">
                        <IconWrapper
                            bgColor="green"
                            variant="circle"
                        >
                            <FaGithub size={20} className="text-porto-secondary"/>
                        </IconWrapper>
                        <IconWrapper
                            bgColor="green"
                            variant="circle"
                        >
                            <FaLinkedin size={20} className="text-porto-secondary"/>
                        </IconWrapper>
                        <IconWrapper
                            bgColor="green"
                            variant="circle"
                        >
                            <LuInstagram size={20} strokeWidth={2.5} className="text-porto-secondary"/>
                        </IconWrapper>
                    </div>
                </div>

                <div>
                    <ul className="flex flex-col items-start gap-1 pt-3 text-center">
                        <li>
                            <a href="#hero">
                                <p className="text-porto-secondary font-semibold pointer-events-none" >
                                    Home
                                </p>
                            </a>
                        </li>
                        <li>
                            <a href="#skill">
                                <p className="text-porto-secondary font-semibold pointer-events-none">
                                    Skill
                                </p>
                            </a>
                        </li>
                        <li>
                            <a href="#project">
                                <p className="text-porto-secondary font-semibold pointer-events-none">
                                    Project
                                </p>
                            </a>
                        </li>
                        <li>
                            <a href="#learning-journey">
                                <p className="text-porto-secondary font-semibold pointer-events-none">
                                    Learning Journey
                                </p>
                            </a>
                        </li>
                        <li>
                            <a href="#contact">
                                <p className="text-porto-secondary font-semibold pointer-events-none">
                                    Contact
                                </p>
                            </a>
                        </li>
                    </ul>
                </div>

                <hr />
            </div>
            <div className="border-t border-white/20 p-8 ">
                <p className="text-porto-secondary">&copy; 2026 Femilia Zahrotun Nisa. All rights reserved.</p>
            </div>
        </section>
    )
}