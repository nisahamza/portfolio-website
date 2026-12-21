    type IconWrapperProps = {
        children?: React.ReactNode;
        bgColor?: "light-blue" | "light-green" | "green";
        variant?: "square" | "circle"
        className?: string;
    }

    export default function IconWrapper({
        children,
        bgColor= "light-blue",
        variant= "circle",
        className= "",
    }: IconWrapperProps ) {
        const styles : string[] = ["p-2", "w-fit"]

        if (bgColor === "light-blue")
            styles.push("bg-porto-blue-200")

        if (bgColor === "light-green")
            styles.push("bg-porto-green-100")

        if (bgColor === "green")
            styles.push("bg-porto-green-500")

        if(variant === "circle")
            styles.push("rounded-full")

        if(variant === "square")
            styles.push("rounded-xl")

        if(className)
            styles.push(className)

        return(
            <div className={styles.join(" ")}>
                {children}
            </div>
        )
    }