import {
    Edit,
    ReceiptIndianRupee,
    Trash2,
    User,
} from "lucide-react";

import { useBill } from "@/hooks/useBill";

import type { Bill } from "@/types/billingTypes";
import type { Patient } from "@/types/patientTypes";

import { getPaymentStatus } from "@/features/billing/billingUtils";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { formatDate } from "@/lib/date";
import { formatCurrency } from "@/lib/currency";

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

interface BillingTableProps {
    bills: Bill[];
    patients: Patient[];
    onEdit: (bill: Bill) => void;
}

export default function BillingTable({
    bills,
    patients,
    onEdit,
}: BillingTableProps) {
    const { deleteBill } = useBill();

    const getPatientName = (
        patient: Bill["patientId"]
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

    const getStatusVariant = (
        status: "Paid" | "Partial" | "Pending"
    ) => {
        switch (status) {
            case "Paid":
                return "secondary";

            case "Partial":
                return "default";

            case "Pending":
                return "destructive";

            default:
                return "secondary";
        }
    };

    if (bills.length === 0) {
        return (
            <div className="rounded-xl border bg-white py-16 text-center">
                <ReceiptIndianRupee className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />

                <h3 className="text-xl font-semibold">
                    No Bills Found
                </h3>

                <p className="mt-2 text-muted-foreground">
                    Create your first bill.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border bg-white">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Patient</TableHead>
                        <TableHead>Treatment</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Paid</TableHead>
                        <TableHead>Due</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">
                            Actions
                        </TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {bills.map((bill) => {
                        const status =
                            getPaymentStatus(
                                bill.amount,
                                bill.paid
                            );

                        return (
                            <TableRow key={bill._id}>
                                <TableCell>
                                    <div className="flex items-center gap-2 font-medium">
                                        <User
                                            size={16}
                                            className="text-muted-foreground"
                                        />

                                        {getPatientName(
                                            bill.patientId
                                        )}
                                    </div>
                                </TableCell>

                                <TableCell>
                                    {bill.treatment}
                                </TableCell>

                                <TableCell>
                                    {formatCurrency(
                                        bill.amount
                                    )}
                                </TableCell>

                                <TableCell>
                                    {formatCurrency(
                                        bill.paid
                                    )}
                                </TableCell>

                                <TableCell className="font-medium">
                                    {formatCurrency(
                                        bill.amount -
                                        bill.paid
                                    )}
                                </TableCell>

                                <TableCell>
                                    {formatDate(
                                        bill.date
                                    )}
                                </TableCell>

                                <TableCell>
                                    <Badge
                                        variant={getStatusVariant(
                                            status
                                        )}
                                    >
                                        {status}
                                    </Badge>
                                </TableCell>

                                <TableCell>
                                    <div className="flex justify-end gap-2">
                                        <Button
                                            size="icon"
                                            variant="outline"
                                            onClick={() =>
                                                onEdit(
                                                    bill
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
                                                        <Trash2 size={16} />
                                                    </Button>
                                                }
                                            />

                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>
                                                        Delete
                                                        Bill?
                                                    </AlertDialogTitle>

                                                    <AlertDialogDescription>
                                                        This
                                                        action
                                                        cannot
                                                        be
                                                        undone.
                                                        The
                                                        billing
                                                        record
                                                        will be
                                                        permanently
                                                        removed.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>

                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>
                                                        Cancel
                                                    </AlertDialogCancel>

                                                    <AlertDialogAction
                                                        onClick={() =>
                                                            deleteBill(
                                                                bill._id
                                                            )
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
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}