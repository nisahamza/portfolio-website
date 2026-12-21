
import { useId } from "react";

type TextFieldProps = {
    label: string;
    name: string;
    placeholder?: string;
    type?: "text" | "email";
    required?: boolean;
    className?: string;
};

export default function TextField({
    label,
    name,
    placeholder,
    type = "text",
    required = false,
    className = "",
}: TextFieldProps) {
    const id = useId();

    return (
        <div className={`flex flex-col gap-2 ${className}`}>
            <label
                htmlFor={id}
                className="font-semibold text-sm text-porto-foreground"
            >
                {label}
                {required && (
                    <span className="text-red-500 ml-1">*</span>
                )}
            </label>

            <input
                id={id}
                name={name}
                type={type}
                placeholder={placeholder}
                required={required}
                className="w-full rounded-lg border border-porto-neutral-300 bg-white px-4 py-2 outline-none focus:border-porto-primary"
            />
        </div>
    );
}
