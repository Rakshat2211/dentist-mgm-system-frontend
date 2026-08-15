import { useMemo, useState } from "react";
import { CalendarPlus, Search } from "lucide-react";

import { useAppointments } from "@/hooks/useAppointments";
import { usePatients } from "@/hooks/usePatients";

import type { Appointment } from "@/types/appointmentTypes";

import AppointmentDialog from "@/components/appointments/AppointmentDialog";
import AppointmentTable from "@/components/appointments/AppointmentTable";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Appointments() {
    const {
        data: appointments = [],
        isLoading: appointmentsLoading,
    } = useAppointments();

    const {
        data: patients = [],
        isLoading: patientsLoading,
    } = usePatients();

    const [search, setSearch] = useState("");

    const [dialogOpen, setDialogOpen] =
        useState(false);

    const [
        selectedAppointment,
        setSelectedAppointment,
    ] = useState<Appointment | null>(null);

    const filteredAppointments =
        useMemo(() => {
            const query =
                search.toLowerCase();

            return appointments.filter(
                (appointment) => {
                    const patientName =
                        typeof appointment.patientId === "string"
                            ? patients.find(
                                  (patient) =>
                                      patient._id ===
                                      appointment.patientId
                              )?.name ?? ""
                            : appointment.patientId?.name ?? "";

                    const doctorName =
                        typeof appointment.doctorId === "string"
                            ? appointment.doctorId
                            : appointment.doctorId?.name ?? "";

                    return [
                        patientName,
                        appointment.purpose,
                        appointment.date,
                        appointment.time,
                        doctorName,
                        appointment.status,
                    ]
                        .join(" ")
                        .toLowerCase()
                        .includes(query);
                }
            );
        }, [
            appointments,
            patients,
            search,
        ]);

    const handleAddAppointment = () => {
        setSelectedAppointment(null);
        setDialogOpen(true);
    };

    const handleEditAppointment = (
        appointment: Appointment
    ) => {
        setSelectedAppointment(
            appointment
        );
        setDialogOpen(true);
    };

    if (
        appointmentsLoading ||
        patientsLoading
    ) {
        return (
            <div className="flex h-64 items-center justify-center">
                Loading...
            </div>
        );
    }

    return (
        <div className="page">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="page-title">
                        Appointments
                    </h1>

                    <p className="page-subtitle">
                        Manage patient
                        appointments.
                    </p>
                </div>

                <Button
                    onClick={
                        handleAddAppointment
                    }
                >
                    <CalendarPlus className="mr-2 h-4 w-4" />
                    New Appointment
                </Button>
            </div>

            <Card className="dashboard-card">
                <CardContent className="pt-6">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                            placeholder="Search appointments..."
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target
                                        .value
                                )
                            }
                            className="pl-10"
                        />
                    </div>
                </CardContent>
            </Card>

            <AppointmentTable
                appointments={
                    filteredAppointments
                }
                patients={patients}
                onEdit={
                    handleEditAppointment
                }
            />

            <AppointmentDialog
                open={dialogOpen}
                appointment={
                    selectedAppointment
                }
                patients={patients}
                onOpenChange={
                    setDialogOpen
                }
            />
        </div>
    );
}