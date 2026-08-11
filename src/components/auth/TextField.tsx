import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface TextFieldProps {
    label: string;
    value: string;
    onChange: (value: string) => void;

    id?: string;
    type?: React.HTMLInputTypeAttribute;
    placeholder?: string;
    disabled?: boolean;
    autoComplete?: string;
    required?: boolean;
}

export default function TextField({
    label,
    value,
    onChange,
    id,
    type = "text",
    placeholder,
    disabled = false,
    autoComplete,
    required = false,
}: TextFieldProps) {
    return (
        <div className="space-y-2">
            <Label htmlFor={id}>{label}</Label>

            <Input
                id={id}
                type={type}
                value={value}
                placeholder={placeholder}
                disabled={disabled}
                autoComplete={autoComplete}
                required={required}
                onChange={(e) =>
                    onChange(e.target.value)
                }
            />
        </div>
    );
}