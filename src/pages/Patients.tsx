import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";

import { usePatients } from "@/hooks/usePatients";

import type { Patient } from "@/types/patientTypes";

import PatientDialog from "@/components/patients/PatientDialog";
import PatientTable from "@/components/patients/PatientTable";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Patients() {
    const {
        data: patients = [],
        isLoading,
        error,
    } = usePatients();

    const [search, setSearch] = useState("");

    const [dialogOpen, setDialogOpen] =
        useState(false);

    const [selectedPatient, setSelectedPatient] =
        useState<Patient | null>(null);

    const filteredPatients = useMemo(() => {
        const query = search.toLowerCase();

        return patients.filter((patient) =>
            [
                patient.name,
                patient.phone,
                patient.complaint,
                patient.gender,
            ]
                .join(" ")
                .toLowerCase()
                .includes(query)
        );
    }, [patients, search]);

    const handleAddPatient = () => {
        setSelectedPatient(null);
        setDialogOpen(true);
    };

    const handleEditPatient = (
        patient: Patient
    ) => {
        setSelectedPatient(patient);
        setDialogOpen(true);
    };

    if (isLoading) {
        return (
            <div className="flex h-64 items-center justify-center">
                Loading patients...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex h-64 items-center justify-center text-red-500">
                Failed to load patients.
            </div>
        );
    }

    return (
        <div className="page">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="page-title">
                        Patients
                    </h1>

                    <p className="page-subtitle">
                        Manage your patients and
                        their records.
                    </p>
                </div>

                <Button
                    onClick={handleAddPatient}
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Patient
                </Button>
            </div>

            <Card className="dashboard-card">
                <CardContent className="pt-6">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                            value={search}
                            placeholder="Search by name, phone..."
                            className="pl-10"
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                        />
                    </div>
                </CardContent>
            </Card>

            <PatientTable
                patients={filteredPatients}
                onEdit={handleEditPatient}
            />

            <PatientDialog
                open={dialogOpen}
                patient={selectedPatient}
                onOpenChange={setDialogOpen}
            />
        </div>
    );
}