import {
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

import Dashboard from "@/pages/Dashboard";
import Patients from "@/pages/Patients";
import Appointments from "@/pages/Appointments";
import Billing from "@/pages/Billing";
import Backup from "@/pages/Backup";

import SignIn from "@/pages/SignIn";
import SignUp from "@/pages/SignUp";

import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

function ProtectedRoute({
    children,
}: {
    children: React.ReactNode;
}) {
    const token = localStorage.getItem("token");

    if (!token) {
        return (
            <Navigate
                to="/signin"
                replace
            />
        );
    }

    return <>{children}</>;
}

function Layout() {
    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-slate-100">
                <Sidebar />

                <div className="md:ml-64">
                    <Header />

                    <main className="p-6">
                        <Routes>
                            <Route
                                path="/"
                                element={
                                    <Navigate
                                        to="/dashboard"
                                        replace
                                    />
                                }
                            />

                            <Route
                                path="/dashboard"
                                element={<Dashboard />}
                            />

                            <Route
                                path="/patients"
                                element={<Patients />}
                            />

                            <Route
                                path="/appointments"
                                element={<Appointments />}
                            />

                            <Route
                                path="/billing"
                                element={<Billing />}
                            />

                            <Route
                                path="/backup"
                                element={<Backup />}
                            />

                            <Route
                                path="*"
                                element={
                                    <Navigate
                                        to="/dashboard"
                                        replace
                                    />
                                }
                            />
                        </Routes>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}

export default function AppRoutes() {
    const token = localStorage.getItem("token");

    return (
        <Routes>
            {/* Public Routes */}
            <Route
                path="/signin"
                element={
                    token ? (
                        <Navigate
                            to="/dashboard"
                            replace
                        />
                    ) : (
                        <SignIn />
                    )
                }
            />

            <Route
                path="/signup"
                element={
                    token ? (
                        <Navigate
                            to="/dashboard"
                            replace
                        />
                    ) : (
                        <SignUp />
                    )
                }
            />

            {/* Protected Routes */}
            <Route
                path="/*"
                element={<Layout />}
            />
        </Routes>
    );
}