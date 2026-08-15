import {
    Calendar,
    Clock,
    Edit,
    Trash2,
    User,
} from "lucide-react";

import {
    useDeleteAppointment,
} from "@/hooks/useAppointments";

import type { Appointment } from "@/types/appointmentTypes";
import type { Patient } from "@/types/patientTypes";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface AppointmentTableProps {
    appointments: Appointment[];
    patients: Patient[];
    onEdit: (appointment: Appointment) => void;
}

export default function AppointmentTable({
    appointments,
    patients,
    onEdit,
}: AppointmentTableProps) {
    const deleteAppointment =
        useDeleteAppointment();

    const getPatientName = (
        patient: Appointment["patientId"]
    ) => {
        if (typeof patient === "string") {
            return (
                patients.find(
                    (item) => item._id === patient
                )?.name ?? "Unknown"
            );
        }

        return patient?.name ?? "Unknown";
    };

    const getDoctorName = (
        doctor: Appointment["doctorId"]
    ) => {
        if (typeof doctor === "string") {
            return doctor;
        }

        return doctor?.name ?? "Unknown";
    };

    const getStatusVariant = (
        status: Appointment["status"]
    ) => {
        switch (status) {
            case "Scheduled":
                return "default";

            case "Completed":
                return "secondary";

            case "Cancelled":
                return "destructive";

            default:
                return "outline";
        }
    };

    if (appointments.length === 0) {
        return (
            <div className="rounded-xl border bg-card py-16 text-center">
                <Calendar className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />

                <h3 className="text-xl font-semibold">
                    No Appointments Found
                </h3>

                <p className="mt-2 text-muted-foreground">
                    Schedule your first appointment.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border bg-card">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>
                            Patient
                        </TableHead>

                        <TableHead>
                            Doctor ID
                        </TableHead>

                        <TableHead>
                            Date
                        </TableHead>

                        <TableHead>
                            Time
                        </TableHead>

                        <TableHead>
                            Purpose
                        </TableHead>

                        <TableHead>
                            Status
                        </TableHead>

                        <TableHead className="text-right">
                            Actions
                        </TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {appointments.map(
                        (appointment) => (
                            <TableRow
                                key={
                                    appointment._id
                                }
                            >
                                <TableCell>
                                    <div className="flex items-center gap-2 font-medium">
                                        <User
                                            size={16}
                                            className="text-muted-foreground"
                                        />

                                        {getPatientName(
                                            appointment.patientId
                                        )}
                                    </div>
                                </TableCell>

                                <TableCell>
                                    {getDoctorName(
                                        appointment.doctorId
                                    )}
                                </TableCell>

                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Calendar
                                            size={15}
                                            className="text-muted-foreground"
                                        />

                                        {
                                            appointment.date
                                        }
                                    </div>
                                </TableCell>

                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Clock
                                            size={15}
                                            className="text-muted-foreground"
                                        />

                                        {
                                            appointment.time
                                        }
                                    </div>
                                </TableCell>

                                <TableCell>
                                    {appointment.purpose ||
                                        "-"}
                                </TableCell>

                                <TableCell>
                                    <Badge
                                        variant={getStatusVariant(
                                            appointment.status
                                        )}
                                    >
                                        {
                                            appointment.status
                                        }
                                    </Badge>
                                </TableCell>

                                <TableCell>
                                    <div className="flex justify-end gap-2">
                                        <Button
                                            size="icon"
                                            variant="outline"
                                            onClick={() =>
                                                onEdit(
                                                    appointment
                                                )
                                            }
                                        >
                                            <Edit size={16} />
                                        </Button>

                                        <AlertDialog>
                                            <AlertDialogTrigger
                                                render={
                                                    <Button
                                                        size="icon"
                                                        variant="destructive"
                                                    >
                                                        <Trash2
                                                            size={
                                                                16
                                                            }
                                                        />
                                                    </Button>
                                                }
                                            />

                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>
                                                        Delete
                                                        Appointment?
                                                    </AlertDialogTitle>

                                                    <AlertDialogDescription>
                                                        This
                                                        action
                                                        cannot
                                                        be
                                                        undone.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>

                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>
                                                        Cancel
                                                    </AlertDialogCancel>

                                                    <AlertDialogAction
                                                        onClick={() =>
                                                            deleteAppointment.mutate(
                                                                appointment._id
                                                            )
                                                        }
                                                        disabled={
                                                            deleteAppointment.isPending
                                                        }
                                                    >
                                                        Delete
                                                    </AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </div>
                                </TableCell>
                            </TableRow>
                        )
                    )}
                </TableBody>
            </Table>
        </div>
    );
}