export type Gender = "Male" | "Female" | "Other";

export interface Patient {
    _id: string;

    name: string;
    phone: string;
    age: number;
    gender: Gender;

    complaint: string;
    notes: string;

    createdAt: string;
    updatedAt: string;
}

export type PatientPayload = Omit<
    Patient,
    "_id" | "createdAt" | "updatedAt"
>;

export interface PatientForm {
    name: string;
    phone: string;
    age: string;
    gender: Gender | "";
    complaint: string;
    notes: string;
}