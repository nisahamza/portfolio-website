
import { useId } from "react";

type TextAreaProps = {
    label: string;
    name: string;
    placeholder?: string;
    required?: boolean;
    rows?: number;
    className?: string;
};

export default function TextArea({
    label,
    name,
    placeholder,
    required = false,
    rows = 4,
    className = "",
}: TextAreaProps) {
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

            <textarea
                id={id}
                name={name}
                placeholder={placeholder}
                required={required}
                rows={rows}
                className="w-full rounded-lg border border-porto-neutral-300 bg-white px-4 py-2 outline-none focus:border-porto-primary resize-y"
            />
        </div>
    );
}
