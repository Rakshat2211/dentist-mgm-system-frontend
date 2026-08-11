import {
    Edit,
    Trash2,
    Phone,
} from "lucide-react";

import { usePatient } from "@/hooks/usePatient";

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

interface PatientTableProps {
    patients: Patient[];
    onEdit: (patient: Patient) => void;
}

export default function PatientTable({
    patients,
    onEdit,
}: PatientTableProps) {
    const {
        deletePatient,
        isDeleting,
    } = usePatient();

    if (patients.length === 0) {
        return (
            <div className="rounded-xl border bg-white py-16 text-center">
                <h3 className="text-xl font-semibold">
                    No Patients Found
                </h3>

                <p className="mt-2 text-slate-500">
                    Add your first patient to get started.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border bg-white">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>

                        <TableHead>Phone</TableHead>

                        <TableHead>Age</TableHead>

                        <TableHead>Gender</TableHead>

                        <TableHead>Complaint</TableHead>

                        <TableHead>Notes</TableHead>

                        <TableHead className="text-right">
                            Actions
                        </TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {patients.map((patient) => (
                        <TableRow key={patient._id}>
                            <TableCell>
                                <p className="font-semibold">
                                    {patient.name}
                                </p>
                            </TableCell>

                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <Phone
                                        size={15}
                                        className="text-slate-400"
                                    />

                                    {patient.phone || "-"}
                                </div>
                            </TableCell>

                            <TableCell>
                                {patient.age}
                            </TableCell>

                            <TableCell>
                                <Badge variant="secondary">
                                    {patient.gender}
                                </Badge>
                            </TableCell>

                            <TableCell>
                                {patient.complaint || "-"}
                            </TableCell>

                            <TableCell className="max-w-xs truncate">
                                {patient.notes || "-"}
                            </TableCell>

                            <TableCell>
                                <div className="flex justify-end gap-2">
                                    <Button
                                        size="icon"
                                        variant="outline"
                                        onClick={() =>
                                            onEdit(patient)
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
                                                    Delete Patient?
                                                </AlertDialogTitle>

                                                <AlertDialogDescription>
                                                    This action cannot be undone.
                                                    The patient and all related
                                                    data will be permanently
                                                    removed.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>

                                            <AlertDialogFooter>
                                                <AlertDialogCancel>
                                                    Cancel
                                                </AlertDialogCancel>

                                                <AlertDialogAction
                                                    disabled={isDeleting}
                                                    onClick={() =>
                                                        deletePatient(
                                                            patient._id
                                                        )
                                                    }
                                                >
                                                    {isDeleting
                                                        ? "Deleting..."
                                                        : "Delete"}
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}