import { useMemo, useState } from "react";
import { ReceiptIndianRupee, Search } from "lucide-react";

import { getPaymentStatus } from "@/features/billing/billingUtils";
import { useBills } from "@/hooks/useBills";
import { usePatients } from "@/hooks/usePatients";

import type { Bill } from "@/types/billingTypes";

import BillingDialog from "@/components/billing/BillingDialog";
import BillingTable from "@/components/billing/BillingTable";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Billing() {
    const {
        data: bills = [],
        isLoading: billsLoading,
        error: billsError,
    } = useBills();

    const {
        data: patients = [],
        isLoading: patientsLoading,
        error: patientsError,
    } = usePatients();

    const [search, setSearch] = useState("");

    const [dialogOpen, setDialogOpen] =
        useState(false);

    const [selectedBill, setSelectedBill] =
        useState<Bill | null>(null);

    const filteredBills = useMemo(() => {
        const query = search.toLowerCase();

        return bills.filter((bill) => {
            const patient = patients.find(
                (patient) =>
                    patient._id === bill.patientId
            );
            const status =
                getPaymentStatus(
                    bill.amount,
                    bill.paid
                );

            return [
                patient?.name,
                bill.treatment,
                bill.date,
                String(bill.amount),
                String(bill.paid),
                status,
            ]
                .join(" ")
                .toLowerCase()
                .includes(query);
        });
    }, [bills, patients, search]);

    const handleAddBill = () => {
        setSelectedBill(null);
        setDialogOpen(true);
    };

    const handleEditBill = (bill: Bill) => {
        setSelectedBill(bill);
        setDialogOpen(true);
    };

    if (billsLoading || patientsLoading) {
        return (
            <div className="flex h-64 items-center justify-center">
                Loading...
            </div>
        );
    }

    if (billsError || patientsError) {
        return (
            <div className="flex h-64 items-center justify-center text-destructive">
                Failed to load billing data.
            </div>
        );
    }

    return (
        <div className="page">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="page-title">
                        Billing
                    </h1>

                    <p className="page-subtitle">
                        Manage patient bills and
                        payments.
                    </p>
                </div>

                <Button onClick={handleAddBill}>
                    <ReceiptIndianRupee className="mr-2 h-4 w-4" />
                    New Bill
                </Button>
            </div>

            <Card className="dashboard-card">
                <CardContent className="pt-6">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                            value={search}
                            placeholder="Search bills..."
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

            <BillingTable
                bills={filteredBills}
                patients={patients}
                onEdit={handleEditBill}
            />

            <BillingDialog
                open={dialogOpen}
                bill={selectedBill}
                patients={patients}
                onOpenChange={setDialogOpen}
            />
        </div>
    );
}