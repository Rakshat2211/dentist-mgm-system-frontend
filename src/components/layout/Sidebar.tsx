import { Link, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    CalendarDays,
    ReceiptIndianRupee,
    Database,
    Hospital,
} from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Patients",
        href: "/patients",
        icon: Users,
    },
    {
        title: "Appointments",
        href: "/appointments",
        icon: CalendarDays,
    },
    {
        title: "Billing",
        href: "/billing",
        icon: ReceiptIndianRupee,
    },
    {
        title: "Backup",
        href: "/backup",
        icon: Database,
    },
];

export default function Sidebar() {
    const location = useLocation();

    return (
        <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r bg-white md:flex md:flex-col">
            {/* Logo */}
            <div className="flex h-20 items-center gap-3 border-b px-6">
                <div className="rounded-xl bg-blue-600 p-2 text-white">
                    <Hospital size={26} />
                </div>

                <div>
                    <h1 className="font-semibold text-slate-800">
                        Maa Sharda
                    </h1>

                    <p className="text-sm text-slate-500">
                        Dental & Implant
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2 p-4">
                {navItems.map((item) => {
                    const Icon = item.icon;

                    const active = location.pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            to={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                                active
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-600 hover:bg-slate-100"
                            )}
                        >
                            <Icon size={20} />
                            {item.title}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="border-t p-4">
                <p className="text-xs text-slate-500">
                    Offline Patient Management
                </p>
            </div>
        </aside>
    );
}