'use client'
import LogoLoop from '@/components/ui/LogoLoop.component';
import { 
    SiNextdotjs, 
    SiReact, 
    SiJavascript, 
    SiHtml5, 
    SiTypescript, 
    SiTailwindcss, 
    SiCss, SiMysql, 
    SiStorybook, 
    SiGithub, 
    SiGitea, 
    SiExpo, 
    SiFigma 
} from 'react-icons/si';

const techLogos = [
    { node: <SiNextdotjs />, title: "Next JS", hoverColor: "#00011F"},
    { node: <SiReact />, title: "React", hoverColor: "#61dafb" },
    { node: <SiReact />, title: "React Native", hoverColor: "#61dafb" },
    { node: <SiJavascript />, title: "JavaScript", hoverColor: "#F7DF1E" },
    { node: <SiHtml5 />, title: "HTML", hoverColor: "#E34F26" },
    { node: <SiTypescript />, title: "Typescript", hoverColor: "#3178C6" },
    { node: <SiTailwindcss />, title: "Tailwindcss", hoverColor: "#38BDF8" },
    { node: <SiCss />, title: "CSS", hoverColor: "#663399" },
    { node: <SiMysql />, title: "Mysql", hoverColor: "#4479A1" },
    { node: <SiStorybook />, title: "Storybook", hoverColor: "#FF4785" },
    { node: <SiGithub />, title: "Github", hoverColor: "#00011F"},
    { node: <SiGitea />, title: "Gitea", hoverColor: "#609926" },
    { node: <SiExpo />, title: "Expo", hoverColor: "#00011F" },
    { node: <SiFigma />, title: "Figma", hoverColor: "#00011F"},
]

export default function Skill() {
    return (
        <section id="skill" className="bg-porto-secondary">
            <h1 className="text-2xl text-center font-semibold pt-4">
                Tools and Technologies I&apos;ve Worked With:
            </h1>
            <div style={{ height: '55px', position: 'relative', overflow: 'hidden', padding: 8}}
            className="mx-5 md:mx-35">
                <LogoLoop
                    logos={techLogos}
                    speed={100}
                    direction="left"
                    logoHeight={28}
                    gap={20}
                    hoverSpeed={0}
                    scaleOnHover
                    labels="inline"
                    ariaLabel="Technology partners"
                    className=""
                />
            </div>
        </section>
    )
} 