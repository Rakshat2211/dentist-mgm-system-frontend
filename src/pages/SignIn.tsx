import { useState } from "react";

import AuthLayout from "@/components/auth/AuthLayout";
import PasswordInput from "@/components/auth/PasswordInput";
import TextField from "@/components/auth/TextField";
import { login } from "@/api/auth.api";

import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
        remember: false,
    });

    const handleChange = (
        field: keyof typeof form,
        value: string | boolean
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

        try {
            const response = await login({
                email: form.email,
                password: form.password,
            });

            localStorage.setItem(
                "token",
                response.data.token
            );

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
            title="Welcome Back"
            subtitle="Sign in to continue."
            footerText="Don't have an account?"
            footerLinkText="Create one"
            footerLink="/signup"
        >
            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >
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

                <PasswordInput
                    id="password"
                    label="Password"
                    value={form.password}
                    onChange={(value) =>
                        handleChange("password", value)
                    }
                />

                <div className="flex items-center justify-between">
                    ...
                </div>

                <Button
                    type="submit"
                    className="w-full"
                >
                    Sign In
                </Button>
            </form>
        </AuthLayout>
    );
}