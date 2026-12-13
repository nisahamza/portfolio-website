import React from "react";

type ButtonProps ={
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "transparent";
    shadow?: boolean;
    type?: "button" | "submit";
    prefix?: React.ReactNode;
    suffix?: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

export default function Button ({
    children,
    variant = "primary",
    shadow = true,
    prefix,
    suffix,
    type = "button",
    className = "",
    onClick,
}: ButtonProps ) {
    const styles: string[] = ["p-2", "rounded-full", "font-bold", "inline-flex", "items-center", "gap-2"]

    if (variant === "primary")
        styles.push("bg-porto-primary", "text-porto-secondary", "border-2", "border-porto-primary")

    if (variant === "secondary")
        styles.push("bg-porto-secondary", "text-porto-primary", "border-2", "border-porto-primary")

    if (variant === "transparent")
        styles.push("bg-transparent")

    if(shadow)
        styles.push("shadow-m")

    if (className)
        styles.push(className)

    return(
        <button className={styles.join(" ")}
            onClick={onClick}
            type={type}
        >
            {prefix && <span>{prefix}</span>}
            {children}
            {suffix && <span>{suffix}</span>}
        </button>
    )
}