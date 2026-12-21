type CardProps ={
    children: React.ReactNode;
    bgColor?: "primary" | "secondary" | "tertiary" | "transparent";
    outlined?: "primary" | "secondary";
    shadow?: boolean;
    className?: string;
}

export default function Card ({
    children,
    bgColor= "secondary",
    outlined= "primary",
    shadow= true,
    className= "",
}: CardProps ) {
    const styles: string[] = ["p-1", "rounded-xl"]

    if (bgColor === "secondary")
        styles.push("bg-porto-secondary")

    if (bgColor === "primary")
        styles.push("bg-porto-primary")

    if(bgColor === "tertiary")
        styles.push("bg-porto-neutral-100")

    if (bgColor === "transparent")
        styles.push("bg-transparent")

    if (outlined === "primary")
        styles.push("border", "border", "border-porto-neutral-300")

    if (outlined === "secondary")
        styles.push("border", "border", "border-porto-neutral-300")

    if (shadow)
        styles.push("shadow-xl")

    if (className)
        styles.push(className)

    return(
        <div className={styles.join(" ")}>
            {children}
        </div>
    )
}