export type AppointmentStatus =
    | "Scheduled"
    | "Completed"
    | "Cancelled";

export interface PopulatedPatient {
    _id: string;
    name: string;
    phone?: string;
    age?: number;
    gender?: string;
}

export interface PopulatedDoctor {
    _id: string;
    name: string;
    email?: string;
}

export interface Appointment {
    _id: string;
    patientId: string | PopulatedPatient;
    doctorId: string | PopulatedDoctor;
    date: string;
    time: string;
    purpose: string;
    status:
    | "Scheduled"
    | "Completed"
    | "Cancelled";
    notes: string;
    createdAt: string;
}

export type AppointmentPayload = Omit<
    Appointment,
    "_id" | "createdAt"
> & {
    patientId: string;
    doctorId: string;
};

export interface AppointmentForm {
    patientId: string;
    doctorId: string;
    date: string;
    time: string;
    purpose: string;
    status: AppointmentStatus | "";
    notes: string;
}