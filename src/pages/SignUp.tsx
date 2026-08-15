import { useState } from "react";

import AuthLayout from "@/components/auth/AuthLayout";
import PasswordInput from "@/components/auth/PasswordInput";
import TextField from "@/components/auth/TextField";
import { register } from "@/api/auth.api";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "Receptionist" as "Doctor" | "Receptionist",
    });

    const handleChange = (
        field: keyof typeof form,
        value: string
    ) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        if (
            form.password !==
            form.confirmPassword
        ) {
            alert("Passwords do not match");
            return;
        }

        try {
            const response = await register({
                name: form.name,
                email: form.email,
                password: form.password,
                role: form.role,
            });

            localStorage.setItem(
                "token",
                response.data.token
            );

            // Optional
            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            navigate("/dashboard", {
                replace: true,
            });
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Create your hospital account."
            footerText="Already have an account?"
            footerLinkText="Sign In"
            footerLink="/signin"
        >
            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >
                <TextField
                    id="name"
                    label="Full Name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(value) =>
                        handleChange("name", value)
                    }
                    autoComplete="name"
                    required
                />

                <TextField
                    id="email"
                    label="Email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(value) =>
                        handleChange("email", value)
                    }
                    autoComplete="email"
                    required
                />

                <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>

                    <Select
                        value={form.role}
                        onValueChange={(value) =>
                            handleChange(
                                "role",
                                value as "Doctor" | "Receptionist"
                            )
                        }
                    >
                        <SelectTrigger id="role">
                            <SelectValue placeholder="Select role" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="Doctor">
                                Doctor
                            </SelectItem>
                            <SelectItem value="Receptionist">
                                Receptionist
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <PasswordInput
                    id="password"
                    label="Password"
                    value={form.password}
                    onChange={(value) =>
                        handleChange("password", value)
                    }
                />

                <PasswordInput
                    id="confirmPassword"
                    label="Confirm Password"
                    value={form.confirmPassword}
                    onChange={(value) =>
                        handleChange(
                            "confirmPassword",
                            value
                        )
                    }
                />

                <Button
                    type="submit"
                    className="w-full"
                >
                    Create Account
                </Button>
            </form>
        </AuthLayout>
    );
}