'use client'
import Button from "./button.component";
import Card from "./card.component";
import { LuSquareArrowOutUpRight } from "react-icons/lu";

type JurneyCardProps = {
    title: string;
    description: string;
    image: string;
    year:string;
    link: string;
}

export default function JurneyCard({
    title,
    description,
    image,
    year,
    link,
}: JurneyCardProps ) {
    return(
        <Card
            bgColor="tertiary"
            outlined="secondary"
            className="px-2"
        >
            <div className="flex items-center py-2 gap-3">
                <div className="shrink-0 h-15 w-15 items-start rounded-full bg-porto-neutral-100 border border-porto-neutral-300 overflow-hidden">
                    <img 
                        src={image}
                        alt={title}
                        className="w-full h-full object-contain"
                    />
                </div>
                <div className="gap-3">
                    <h2 className="text-medium  font-semibold">{title}</h2>
                    <p className="text-medium font-medium text-porto-neutral-400">{description}</p>
                </div>
                <div className="shrink-0 border-l border-porto-primary border-l-2 ml-auto">
                    <span className="inline-block px-3 py-2 text-medium text-porto-primary font-semibold">{year}</span>
                </div>
            </div>
            <Button
                variant="text-primary"
                suffix={<LuSquareArrowOutUpRight/>}
                onClick={() => window.open(link, "_blank")}
            >
                View Certificate
            </Button>
        </Card>
    )
}