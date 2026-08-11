import { useNavigate } from "react-router-dom";
import {
    Bell,
    LogOut,
    Search,
    UserCircle2,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { logout } from "@/api/auth.api";

export default function Header() {
    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const handleLogout = () => {
        logout();

        navigate("/signin", {
            replace: true,
        });

        window.location.reload();
    };

    return (
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b bg-white px-6">
            {/* Left */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800">
                    Hospital Management System
                </h2>

                <p className="text-sm text-slate-500">
                    Manage patients, appointments and billing
                </p>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
                <div className="hidden w-72 lg:block">
                    <div className="relative">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <Input
                            placeholder="Search patients..."
                            className="pl-10"
                        />
                    </div>
                </div>

                <Button
                    variant="ghost"
                    size="icon"
                >
                    <Bell size={20} />
                </Button>

                <div className="flex items-center gap-3 rounded-xl border px-3 py-2">
                    <UserCircle2
                        size={34}
                        className="text-blue-600"
                    />

                    <div className="hidden text-left sm:block">
                        <p className="text-sm font-semibold">
                            {user?.name ?? "User"}
                        </p>

                        <p className="text-xs text-slate-500">
                            {user?.role ?? "Receptionist"}
                        </p>
                    </div>
                </div>

                <Button
                    variant="outline"
                    onClick={handleLogout}
                >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
            </div>
        </header>
    );
}