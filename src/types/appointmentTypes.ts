export type AppointmentStatus =
    | "Scheduled"
    | "Completed"
    | "Cancelled";

export interface Appointment {
    _id: string;
    patientId: string;
    doctorId: string;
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
>;

export interface AppointmentForm {
    patientId: string;
    doctorId: string;
    date: string;
    time: string;
    purpose: string;
    status: AppointmentStatus | "";
    notes: string;
}