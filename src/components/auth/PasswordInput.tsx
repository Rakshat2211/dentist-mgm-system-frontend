import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PasswordInputProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    id?: string;
}

export default function PasswordInput({
    label,
    value,
    onChange,
    placeholder = "••••••••",
    id,
}: PasswordInputProps) {
    const [showPassword, setShowPassword] =
        useState(false);

    return (
        <div className="space-y-2">
            <Label htmlFor={id}>{label}</Label>

            <div className="relative">
                <Input
                    id={id}
                    type={
                        showPassword
                            ? "text"
                            : "password"
                    }
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) =>
                        onChange(e.target.value)
                    }
                    className="pr-10"
                />

                <button
                    type="button"
                    onClick={() =>
                        setShowPassword(
                            !showPassword
                        )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                >
                    {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                    ) : (
                        <Eye className="h-4 w-4" />
                    )}
                </button>
            </div>
        </div>
    );
}