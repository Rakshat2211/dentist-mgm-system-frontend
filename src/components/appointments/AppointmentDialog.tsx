import { useEffect, useState } from "react";

import {
    useCreateAppointment,
    useUpdateAppointment,
} from "@/hooks/useAppointments";
import { useDoctors } from "@/hooks/useDoctors";

import type {
    Appointment,
    AppointmentForm,
    AppointmentPayload,
} from "@/types/appointmentTypes";

import type { Patient } from "@/types/patientTypes";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface AppointmentDialogProps {
    open: boolean;
    appointment: Appointment | null;
    patients: Patient[];
    onOpenChange: (open: boolean) => void;
}

const initialForm: AppointmentForm = {
    patientId: "",
    doctorId: "",
    date: "",
    time: "",
    purpose: "",
    status: "",
    notes: "",
};

export default function AppointmentDialog({
    open,
    appointment,
    patients,
    onOpenChange,
}: AppointmentDialogProps) {
    const createAppointmentMutation =
        useCreateAppointment();

    const updateAppointmentMutation =
        useUpdateAppointment();

    const {
        data: doctors = [],
        isLoading: doctorsLoading,
        isError: doctorsError,
    } = useDoctors();

    const [form, setForm] =
        useState<AppointmentForm>(initialForm);

    useEffect(() => {
        if (appointment) {
            setForm({
                patientId:
                    typeof appointment.patientId === "string"
                        ? appointment.patientId
                        : appointment.patientId._id,
                doctorId:
                    typeof appointment.doctorId === "string"
                        ? appointment.doctorId
                        : appointment.doctorId._id,
                date: appointment.date,
                time: appointment.time,
                purpose: appointment.purpose,
                status: appointment.status,
                notes: appointment.notes,
            });
        } else {
            setForm(initialForm);
        }
    }, [appointment, open]);

    const handleChange = <
        K extends keyof AppointmentForm
    >(
        field: K,
        value: AppointmentForm[K]
    ) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const loading =
        createAppointmentMutation.isPending ||
        updateAppointmentMutation.isPending;

    const selectedPatientName =
        patients.find(
            (patient) => patient._id === form.patientId
        )?.name ?? "Select Patient";

    const selectedDoctorName =
        doctors.find(
            (doctor) => doctor._id === form.doctorId
        )?.name ??
        (doctorsLoading
            ? "Loading doctors..."
            : doctorsError
                ? "Unable to load doctors"
                : "Select Doctor");

    const handleSubmit = async () => {
        if (
            !form.patientId ||
            !form.doctorId ||
            !form.date ||
            !form.time ||
            !form.status
        ) {
            return;
        }

        const payload: AppointmentPayload = {
            patientId: form.patientId,
            doctorId: form.doctorId,
            date: form.date,
            time: form.time,
            purpose: form.purpose.trim() || "General consultation",
            status: form.status || "Scheduled",
            notes: form.notes.trim(),
        };

        try {
            if (appointment) {
                await updateAppointmentMutation.mutateAsync({
                    id: appointment._id,
                    payload,
                });
            } else {
                await createAppointmentMutation.mutateAsync(
                    payload
                );
            }

            setForm(initialForm);
            onOpenChange(false);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle>
                        {appointment
                            ? "Edit Appointment"
                            : "New Appointment"}
                    </DialogTitle>

                    <DialogDescription>
                        Schedule or update a patient
                        appointment.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-5 py-4">
                    <div className="grid gap-2">
                        <Label>Patient *</Label>

                        <Select
                            value={form.patientId}
                            onValueChange={(value) =>
                                handleChange("patientId", value ?? "")
                            }
                        >
                            <SelectTrigger>
                                <span className="truncate">
                                    {selectedPatientName}
                                </span>
                            </SelectTrigger>

                            <SelectContent>
                                {patients.map(
                                    (patient) => (
                                        <SelectItem
                                            key={
                                                patient._id
                                            }
                                            value={
                                                patient._id
                                            }
                                        >
                                            {
                                                patient.name
                                            }
                                        </SelectItem>
                                    )
                                )}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-2">
                        <Label>
                            Doctor *
                        </Label>

                        <Select
                            value={form.doctorId || undefined}
                            onValueChange={(value) =>
                                handleChange("doctorId", value ?? "")
                            }
                            disabled={doctorsLoading || doctorsError}
                        >
                            <SelectTrigger>
                                <span className="truncate">
                                    {selectedDoctorName}
                                </span>
                            </SelectTrigger>

                            <SelectContent>
                                {doctorsLoading && (
                                    <SelectItem value="loading" disabled>
                                        Loading doctors...
                                    </SelectItem>
                                )}

                                {!doctorsLoading && !doctorsError && doctors.length === 0 && (
                                    <SelectItem value="empty" disabled>
                                        No doctors available. Create a doctor account first.
                                    </SelectItem>
                                )}

                                {!doctorsLoading && !doctorsError && doctors.map((doctor) => (
                                    <SelectItem
                                        key={doctor._id}
                                        value={doctor._id}
                                    >
                                        {doctor.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="grid gap-2">
                            <Label>
                                Date *
                            </Label>

                            <Input
                                type="date"
                                value={
                                    form.date
                                }
                                onChange={(e) =>
                                    handleChange(
                                        "date",
                                        e.target
                                            .value
                                    )
                                }
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label>
                                Time *
                            </Label>

                            <Input
                                type="time"
                                value={
                                    form.time
                                }
                                onChange={(e) =>
                                    handleChange(
                                        "time",
                                        e.target
                                            .value
                                    )
                                }
                            />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label>
                            Purpose
                        </Label>

                        <Input
                            value={
                                form.purpose
                            }
                            placeholder="Routine Checkup"
                            onChange={(e) =>
                                handleChange(
                                    "purpose",
                                    e.target
                                        .value
                                )
                            }
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label>
                            Status
                        </Label>

                        <Select
                            value={form.status}
                            onValueChange={(value) =>
                                handleChange(
                                    "status",
                                    (value ?? "") as AppointmentForm["status"]
                                )
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select Status" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="Scheduled">
                                    Scheduled
                                </SelectItem>

                                <SelectItem value="Completed">
                                    Completed
                                </SelectItem>

                                <SelectItem value="Cancelled">
                                    Cancelled
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-2">
                        <Label>
                            Notes
                        </Label>

                        <Textarea
                            rows={4}
                            value={
                                form.notes
                            }
                            placeholder="Additional appointment notes..."
                            onChange={(e) =>
                                handleChange(
                                    "notes",
                                    e.target
                                        .value
                                )
                            }
                        />
                    </div>

                    <DialogFooter showCloseButton>
                        <Button
                            onClick={
                                handleSubmit
                            }
                            disabled={
                                loading
                            }
                        >
                            {loading
                                ? appointment
                                    ? "Updating..."
                                    : "Creating..."
                                : appointment
                                    ? "Update Appointment"
                                    : "Create Appointment"}
                        </Button>
                    </DialogFooter>
                </div>
            </DialogContent>
        </Dialog >
    );
}