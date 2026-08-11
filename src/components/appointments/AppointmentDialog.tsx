import { useEffect, useState } from "react";

import {
    useCreateAppointment,
    useUpdateAppointment,
} from "@/hooks/useAppointments";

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

    const [form, setForm] =
        useState<AppointmentForm>(initialForm);

    useEffect(() => {
        if (appointment) {
            setForm({
                patientId: appointment.patientId,
                doctorId: appointment.doctorId,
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
            purpose: form.purpose.trim(),
            status: form.status,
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
                                <SelectValue placeholder="Select Patient" />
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
                            Doctor ID *
                        </Label>

                        <Input
                            value={
                                form.doctorId
                            }
                            placeholder="Doctor ID"
                            onChange={(e) =>
                                handleChange(
                                    "doctorId",
                                    e.target.value
                                )
                            }
                        />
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