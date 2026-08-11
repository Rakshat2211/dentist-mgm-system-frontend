import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Hospital } from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
} from "@/components/ui/card";

interface AuthLayoutProps {
    title: string;
    subtitle: string;
    children: ReactNode;
    footerText: string;
    footerLinkText: string;
    footerLink: string;
}

export default function AuthLayout({
    title,
    subtitle,
    children,
    footerText,
    footerLinkText,
    footerLink,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
            <div className="w-full max-w-md">
                {/* Logo */}

                <div className="mb-8 flex flex-col items-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                        <Hospital className="h-8 w-8 text-primary" />
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight text-foreground">
                        HospitalMS
                    </h1>

                    <p className="mt-2 text-center text-sm text-muted-foreground">
                        Simple & Secure Hospital Management
                    </p>
                </div>

                {/* Card */}

                <Card className="border shadow-sm">
                    <CardHeader className="space-y-2 pb-4 text-center">
                        <h2 className="text-2xl font-semibold text-foreground">
                            {title}
                        </h2>

                        <p className="text-sm text-muted-foreground">
                            {subtitle}
                        </p>
                    </CardHeader>

                    <CardContent className="space-y-6">
                        {children}

                        <div className="border-t pt-6 text-center text-sm text-muted-foreground">
                            {footerText}{" "}
                            <Link
                                to={footerLink}
                                className="font-medium text-primary transition-colors hover:text-primary/80"
                            >
                                {footerLinkText}
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}