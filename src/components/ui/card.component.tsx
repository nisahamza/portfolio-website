type CardProps ={
    children: React.ReactNode;
    bgColor?: "secondary" | "primary" | "transparent";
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
    const styles: string[] = ["p-6", "rounded-xl"]

    if (bgColor === "secondary")
        styles.push("bg-porto-secondary")

    if (bgColor === "primary")
        styles.push("bg-porto-primary")

    if (bgColor === "transparent")
        styles.push("bg-transparent")

    if (outlined === "primary")
        styles.push("border", "border", "border-porto-primary")

    if (outlined === "secondary")
        styles.push("border", "border", "border-porto-secondary")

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