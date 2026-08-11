import {
    CalendarDays,
    IndianRupee,
    Users,
} from "lucide-react";

import { useDashboard } from "@/hooks/useDashboard";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export default function Dashboard() {
    const {
        data,
        isLoading,
        error,
    } = useDashboard();

    const today = new Date().toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        }
    );

    if (isLoading) {
        return (
            <div className="flex h-[70vh] items-center justify-center">
                Loading dashboard...
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="flex h-[70vh] items-center justify-center text-red-500">
                Failed to load dashboard.
            </div>
        );
    }

    const stats = [
        {
            title: "Total Patients",
            value: data.stats.totalPatients,
            icon: Users,
            color: "text-primary",
            bg: "bg-primary/10",
        },
        {
            title: "Today's Appointments",
            value: data.stats.todayAppointments,
            icon: CalendarDays,
            color: "text-emerald-600",
            bg: "bg-emerald-100",
        },
        {
            title: "Revenue",
            value: `₹${data.stats.totalRevenue.toLocaleString()}`,
            icon: IndianRupee,
            color: "text-emerald-600",
            bg: "bg-emerald-100",
        },
    ];

    return (
        <div className="page">
            <Card className="dashboard-card">
                <CardContent className="py-7">
                    <h1 className="page-title">
                        Welcome Back 👋
                    </h1>

                    <p className="page-subtitle">
                        Here's what's happening at
                        your clinic today.
                    </p>

                    <p className="mt-5 text-sm font-medium text-primary">
                        {today}
                    </p>
                </CardContent>
            </Card>

            {/* Stats */}

            <div className="grid gap-6 md:grid-cols-3">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <Card
                            key={stat.title}
                            className="dashboard-card dashboard-card-hover"
                        >
                            <CardContent className="flex items-center justify-between py-6">
                                <div>
                                    <p className="stat-title">
                                        {stat.title}
                                    </p>

                                    <h2 className="stat-value">
                                        {stat.value}
                                    </h2>
                                </div>

                                <div
                                    className={`rounded-xl ${stat.bg} p-4`}
                                >
                                    <Icon
                                        className={
                                            stat.color
                                        }
                                        size={28}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Appointments + Recent Patients */}

            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="dashboard-card lg:col-span-2">
                    <CardHeader>
                        <CardTitle>
                            Today's Appointments
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <div className="space-y-4">
                            {data.todayAppointments
                                .length === 0 ? (
                                <p className="text-muted-foreground">
                                    No appointments
                                    today.
                                </p>
                            ) : (
                                data.todayAppointments.map(
                                    (
                                        appointment
                                    ) => (
                                        <div
                                            key={
                                                appointment._id
                                            }
                                            className="dashboard-list-item flex items-center justify-between"
                                        >
                                            <div>
                                                <h3 className="font-semibold">
                                                    {
                                                        appointment.patientName
                                                    }
                                                </h3>

                                                <p className="text-sm text-muted-foreground">
                                                    {
                                                        appointment.purpose
                                                    }
                                                </p>
                                            </div>

                                            <span className="rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
                                                {
                                                    appointment.time
                                                }
                                            </span>
                                        </div>
                                    )
                                )
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card className="dashboard-card">
                    <CardHeader>
                        <CardTitle>
                            Recent Patients
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <div className="space-y-3">
                            {data.recentPatients
                                .length === 0 ? (
                                <p className="text-muted-foreground">
                                    No recent
                                    patients.
                                </p>
                            ) : (
                                data.recentPatients.map(
                                    (
                                        patient
                                    ) => (
                                        <div
                                            key={
                                                patient._id
                                            }
                                            className="dashboard-list-item flex items-center gap-3"
                                        >
                                            <div className="icon-primary flex h-11 w-11 items-center justify-center rounded-full font-semibold">
                                                {patient.name.charAt(
                                                    0
                                                )}
                                            </div>

                                            <div>
                                                <p className="font-medium">
                                                    {
                                                        patient.name
                                                    }
                                                </p>

                                                <p className="text-xs text-muted-foreground">
                                                    New
                                                    Patient
                                                </p>
                                            </div>
                                        </div>
                                    )
                                )
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Revenue */}

            <Card className="dashboard-card">
                <CardHeader>
                    <CardTitle>
                        Revenue Summary
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <div className="grid gap-6 md:grid-cols-4">
                        <div>
                            <p className="stat-title">
                                Today's Revenue
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-emerald-600">
                                ₹
                                {data.revenue.today.toLocaleString()}
                            </h2>
                        </div>

                        <div>
                            <p className="stat-title">
                                Pending Payments
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-red-500">
                                ₹
                                {data.revenue.pending.toLocaleString()}
                            </h2>
                        </div>

                        <div>
                            <p className="stat-title">
                                Completed Bills
                            </p>

                            <h2 className="mt-2 text-2xl font-bold">
                                {
                                    data.revenue
                                        .completedBills
                                }
                            </h2>
                        </div>

                        <div>
                            <p className="stat-title">
                                This Month
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-primary">
                                ₹
                                {data.revenue.month.toLocaleString()}
                            </h2>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}