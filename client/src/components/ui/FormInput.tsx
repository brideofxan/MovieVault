interface FormInputProps {
    type: "email" | "password" | "text" | "number" | "url";
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
}

export function FormInput({ type, placeholder, value, onChange }: FormInputProps) {
    return (
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required
            className="w-full bg-neutral-800 text-white placeholder-neutral-400 px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-white"
        />
    );
}