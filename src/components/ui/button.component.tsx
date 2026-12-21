import React from "react";

type ButtonProps ={
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "dark-green" |"text-primary";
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
    const styles: string[] = ["p-2", "font-bold", "inline-flex", "items-center", "justify-center","gap-2", "cursor-pointer"]

    if (variant === "primary")
        styles.push("bg-porto-primary", "text-porto-neutral-200", "border-2", "border-porto-primary", "rounded-full"
    )

    if (variant === "secondary")
        styles.push("bg-porto-neutral-200", "text-porto-primary", "border-2", "border-porto-primary", "rounded-full"
    )

    if (variant === "dark-green")
        styles.push("bg-porto-green-600", "text-porto-secondary", "border-2", "border-solid", "rounded-full"
    )

    if (variant === "text-primary")
        styles.push("bg-transparent", "text-porto-primary")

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