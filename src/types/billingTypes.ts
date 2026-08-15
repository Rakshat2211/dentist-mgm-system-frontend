export type PaymentStatus =
    | "Pending"
    | "Partial"
    | "Paid";

export interface PopulatedPatient {
    _id: string;
    name: string;
    phone?: string;
}

export interface Bill {
    _id: string;
    patientId: string | PopulatedPatient;
    treatment: string;
    amount: number;
    paid: number;
    date: string;
    notes: string;
    createdAt: string;
}

export type BillPayload = Omit<
    Bill,
    "_id" | "createdAt"
> & {
    patientId: string;
};

export interface BillForm {
    patientId: string;
    treatment: string;
    amount: string;
    paid: string;
    date: string;
    notes: string;
}