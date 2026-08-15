import { useEffect, useState } from "react";

import { useBill } from "@/hooks/useBill";

import type {
    Bill,
    BillForm,
    BillPayload,
} from "@/types/billingTypes";

import type { Patient } from "@/types/patientTypes";

import { getPaymentStatus } from "@/features/billing/billingUtils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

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

interface BillingDialogProps {
    open: boolean;
    bill: Bill | null;
    patients: Patient[];
    onOpenChange: (open: boolean) => void;
}

const initialForm: BillForm = {
    patientId: "",
    treatment: "",
    amount: "",
    paid: "",
    date: "",
    notes: "",
};

export default function BillingDialog({
    open,
    bill,
    patients,
    onOpenChange,
}: BillingDialogProps) {
    const {
        createBill,
        updateBill,
        isCreating,
        isUpdating,
    } = useBill();

    const [form, setForm] =
        useState<BillForm>(initialForm);

    useEffect(() => {
        if (bill) {
            setForm({
                patientId:
                    typeof bill.patientId === "string"
                        ? bill.patientId
                        : bill.patientId._id,
                treatment: bill.treatment,
                amount: String(bill.amount),
                paid: String(bill.paid),
                date: bill.date,
                notes: bill.notes,
            });
        } else {
            setForm(initialForm);
        }
    }, [bill, open]);

    const handleChange = <
        K extends keyof BillForm
    >(
        field: K,
        value: BillForm[K]
    ) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const amount =
        Number(form.amount) || 0;

    const paid =
        Number(form.paid) || 0;

    const paymentStatus =
        getPaymentStatus(
            amount,
            paid
        );

    const selectedPatientName =
        patients.find(
            (patient) => patient._id === form.patientId
        )?.name ?? "Select Patient";

    const handleSubmit = async () => {
        if (
            !form.patientId ||
            !form.treatment.trim() ||
            !form.amount ||
            !form.date
        ) {
            return;
        }

        const payload: BillPayload = {
            patientId: form.patientId,
            treatment: form.treatment.trim(),
            amount: Number(form.amount),
            paid: Number(form.paid),
            date: form.date,
            notes: form.notes.trim(),
        };

        try {
            if (bill) {
                await updateBill({
                    id: bill._id,
                    payload,
                });
            } else {
                await createBill(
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
            <DialogContent className="max-w-xl w-[92vw] overflow-hidden">
                <DialogHeader className="pr-6">
                    <DialogTitle>
                        {bill
                            ? "Edit Bill"
                            : "New Bill"}
                    </DialogTitle>

                    <DialogDescription>
                        Create or update a
                        patient bill.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-5 py-4 overflow-y-auto pr-1 max-h-[75vh]">
                    <div className="grid gap-2">
                        <Label>
                            Patient *
                        </Label>

                        <Select
                            value={
                                form.patientId ||
                                undefined
                            }
                            onValueChange={(
                                value
                            ) =>
                                handleChange(
                                    "patientId",
                                    value ??
                                    ""
                                )
                            }
                        >
                            <SelectTrigger>
                                <span className="truncate">
                                    {selectedPatientName}
                                </span>
                            </SelectTrigger>

                            <SelectContent>
                                {patients.map(
                                    (
                                        patient
                                    ) => (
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
                            Treatment *
                        </Label>

                        <Input
                            value={
                                form.treatment
                            }
                            placeholder="General Checkup"
                            onChange={(
                                e
                            ) =>
                                handleChange(
                                    "treatment",
                                    e.target
                                        .value
                                )
                            }
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="grid gap-2">
                            <Label>
                                Total Amount *
                            </Label>

                            <Input
                                type="number"
                                min="0"
                                value={
                                    form.amount
                                }
                                placeholder="0"
                                onChange={(
                                    e
                                ) =>
                                    handleChange(
                                        "amount",
                                        e.target
                                            .value
                                    )
                                }
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label>
                                Amount Paid
                            </Label>

                            <Input
                                type="number"
                                min="0"
                                value={
                                    form.paid
                                }
                                placeholder="0"
                                onChange={(
                                    e
                                ) =>
                                    handleChange(
                                        "paid",
                                        e.target
                                            .value
                                    )
                                }
                            />
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <Label className="whitespace-nowrap">
                            Payment Status
                        </Label>

                        <Badge
                            variant={
                                paymentStatus ===
                                    "Paid"
                                    ? "secondary"
                                    : paymentStatus ===
                                        "Partial"
                                        ? "default"
                                        : "destructive"
                            }
                        >
                            {
                                paymentStatus
                            }
                        </Badge>
                    </div>

                    <div className="grid gap-2">
                        <Label>
                            Billing Date
                            *
                        </Label>

                        <Input
                            type="date"
                            value={
                                form.date
                            }
                            onChange={(
                                e
                            ) =>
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
                            Notes
                        </Label>

                        <Textarea
                            rows={4}
                            value={
                                form.notes
                            }
                            placeholder="Additional billing notes..."
                            onChange={(
                                e
                            ) =>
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
                                isCreating ||
                                isUpdating
                            }
                        >
                            {isCreating ||
                                isUpdating
                                ? bill
                                    ? "Updating..."
                                    : "Creating..."
                                : bill
                                    ? "Update Bill"
                                    : "Create Bill"}
                        </Button>
                    </DialogFooter>
                </div>
            </DialogContent>
        </Dialog>
    );
}