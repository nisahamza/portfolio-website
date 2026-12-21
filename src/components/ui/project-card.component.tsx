'use client'
import Card from "./card.component";
import Button from "./button.component";
import { CgFileDocument } from "react-icons/cg";
import { LuSquareArrowOutUpRight } from "react-icons/lu";
import { FiArrowUpRight } from "react-icons/fi";

const techColors: Record<string, string> = {
  "Laravel": 'bg-orange-100 text-[#AC4826]',
  "PHP": 'bg-blue-100 text-[#3D69C7]',
  "Bootstrap": 'bg-purple-100 text-[#AE50AF]',
  "JavaScript": 'bg-yellow-100 text-[#B28F58]',
  "React": 'bg-cyan-100 text-cyan-700',
  "Vite": 'bg-violet-100 text-violet-700',
  "Next.js": 'bg-porto-neutral-300 text-black-100',
  "Midtrans": 'bg-blue-100 text-blue-800',
  "TailwindCSS": 'bg-blue-100 text-blue-500',
  "Node.js": 'bg-porto-neutral-300 text-green-600',
};

type ProjectCardProps = {
    title: string;
    description: string;
    image: string;
    tech: string[];
    demoUrl?: string;
    documentationUrl?: string;
}

export default function ProjectCard({
    title,
    description,
    image,
    tech,
    demoUrl,
    documentationUrl,
}: ProjectCardProps ) {
    return(
        <Card
            bgColor="secondary"
            outlined="secondary"
            className="w-full md:flex-1 md:min-w-10"
        >
            <div className="flex flex-col gap-2 p-2">
                <img
                    src={image}
                    alt="title"
                    className="max-w-100 max-h-40 rounded-lg"
                />
                <h2 className="text-xl">
                    {title}
                </h2>
                <p className="text-sm text-neutral-500">
                    {description}
                </p>
                <div className="flex flex-wrap gap-2">
                    {tech.map((tech) => (
                        <span
                            key={tech}
                            className=
                            {`rounded-full text-xs font-semibold px-3 py-1
                                ${techColors[tech]?? 
                                    "bg-porto-green-100 text-porto-primary"
                                }
                            `}
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap gap-2 p-2">
                {demoUrl && (
                    <Button
                        prefix={<LuSquareArrowOutUpRight/>}
                        suffix={<FiArrowUpRight/>}
                        type="button"
                        variant="text-primary"
                        onClick={() => window.open(demoUrl, "_blank")}
                        className="border-r border-porto-primary/50"
                    >
                        Live Demo
                    </Button>
                )}
                {documentationUrl && (
                    <Button
                        prefix={<CgFileDocument/>}
                        suffix={<FiArrowUpRight/>}
                        type="button"
                        variant="text-primary"
                        onClick={() => window.open(documentationUrl, "_blank")}
                    >
                        Documentation
                    </Button>
                )}
            </div>
        </Card>
    )
}