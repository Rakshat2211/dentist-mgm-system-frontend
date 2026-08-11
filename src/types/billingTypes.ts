export type PaymentStatus =
    | "Pending"
    | "Partial"
    | "Paid";

export interface Bill {
    _id: string;
    patientId: string;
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
>;

export interface BillForm {
    patientId: string;
    treatment: string;
    amount: string;
    paid: string;
    date: string;
    notes: string;
}