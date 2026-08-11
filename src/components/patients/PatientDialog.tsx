import { useEffect, useState } from "react";

import type {
    Patient,
    PatientForm,
    PatientPayload,
} from "@/types/patientTypes";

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
import { usePatient } from "@/hooks/usePatient";

interface PatientDialogProps {
    open: boolean;
    patient: Patient | null;
    onOpenChange: (open: boolean) => void;
}

const initialForm: PatientForm = {
    name: "",
    phone: "",
    age: "",
    gender: "",
    complaint: "",
    notes: "",
};

export default function PatientDialog({
    open,
    patient,
    onOpenChange,
}: PatientDialogProps) {
    const {
        createPatient,
        updatePatient,
    } = usePatient();

    const [loading, setLoading] =
        useState(false);

    const [form, setForm] =
        useState(initialForm);

    useEffect(() => {
        if (patient) {
            setForm({
                name: patient.name,
                phone: patient.phone,
                age: String(patient.age),
                gender: patient.gender,
                complaint: patient.complaint,
                notes: patient.notes,
            });
        } else {
            setForm(initialForm);
        }
    }, [patient, open]);

    const handleChange = <
        K extends keyof PatientForm
    >(
        field: K,
        value: PatientForm[K]
    ) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = async () => {
        if (!form.name.trim()) return;

        if (!form.gender) return;

        const payload: PatientPayload = {
            name: form.name.trim(),
            phone: form.phone.trim(),
            age: Number(form.age),
            gender: form.gender,
            complaint: form.complaint.trim(),
            notes: form.notes.trim(),
        };

        try {
            setLoading(true);

            if (patient) {
                await updatePatient({
                    id: patient._id,
                    payload,
                });
            } else {
                await createPatient(payload);
            }

            onOpenChange(false);
            setForm(initialForm);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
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
                        {patient
                            ? "Edit Patient"
                            : "Add New Patient"}
                    </DialogTitle>

                    <DialogDescription>
                        Fill in the patient's
                        information below.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-5 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">
                            Patient Name *
                        </Label>

                        <Input
                            id="name"
                            value={form.name}
                            placeholder="Enter patient name"
                            onChange={(e) =>
                                handleChange(
                                    "name",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="phone">
                                Phone Number
                            </Label>

                            <Input
                                id="phone"
                                value={form.phone}
                                placeholder="9876543210"
                                onChange={(e) =>
                                    handleChange(
                                        "phone",
                                        e.target
                                            .value
                                    )
                                }
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="age">
                                Age
                            </Label>

                            <Input
                                id="age"
                                type="number"
                                value={form.age}
                                placeholder="25"
                                onChange={(e) =>
                                    handleChange(
                                        "age",
                                        e.target
                                            .value
                                    )
                                }
                            />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label>
                            Gender
                        </Label>

                        <Select
                            value={form.gender}
                            onValueChange={(
                                value
                            ) =>
                                handleChange(
                                    "gender",
                                    value as PatientForm["gender"]
                                )
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select Gender" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="Male">
                                    Male
                                </SelectItem>

                                <SelectItem value="Female">
                                    Female
                                </SelectItem>

                                <SelectItem value="Other">
                                    Other
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="complaint">
                            Chief Complaint
                        </Label>

                        <Input
                            id="complaint"
                            value={
                                form.complaint
                            }
                            placeholder="Tooth pain, RCT, Implant..."
                            onChange={(e) =>
                                handleChange(
                                    "complaint",
                                    e.target
                                        .value
                                )
                            }
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="notes">
                            Medical History /
                            Notes
                        </Label>

                        <Textarea
                            id="notes"
                            rows={5}
                            value={form.notes}
                            placeholder="Enter additional notes..."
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
                                ? patient
                                    ? "Updating..."
                                    : "Adding..."
                                : patient
                                    ? "Update Patient"
                                    : "Add Patient"}
                        </Button>
                    </DialogFooter>
                </div>
            </DialogContent>
        </Dialog>
    );
}