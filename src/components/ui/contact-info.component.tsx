type ContactInfoProps = {
    title: string;
    description: string;
    size?: "sm" | "lg" | "base" | "xs";
}

export default function ContactInfo({
    title,
    description,
    size= "sm",
}: ContactInfoProps ) {

    const titleSize = size === "lg"? "text-lg" : "text-sm"
    const descriptionSize = size === "lg"? "text-base" : "text-xs"

    return (
        <div className="flex flex-col">
            <span className={`font-bold text-porto-neutral-600 ${titleSize}`}>{title}</span>
            <span className={`font-medium text-porto-neutral-600 ${descriptionSize}`}>{description}</span>
        </div>
    )
}