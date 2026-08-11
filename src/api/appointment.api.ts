import api from "./axios";

import type { ApiResponse } from "@/types/api";
import type {
    Appointment,
    AppointmentPayload,
} from "@/types/appointmentTypes";

export const getAppointments = async (): Promise<
    Appointment[]
> => {
    const { data } = await api.get<
        ApiResponse<Appointment[]>
    >("/appointments");

    return data.data;
};

export const getAppointment = async (
    id: string
): Promise<Appointment> => {
    const { data } = await api.get<
        ApiResponse<Appointment>
    >(`/appointments/${id}`);

    return data.data;
};

export const createAppointment = async (
    payload: AppointmentPayload
): Promise<Appointment> => {
    const { data } = await api.post<
        ApiResponse<Appointment>
    >("/appointments", payload);

    return data.data;
};

export const updateAppointment = async (
    id: string,
    payload: AppointmentPayload
): Promise<Appointment> => {
    const { data } = await api.put<
        ApiResponse<Appointment>
    >(`/appointments/${id}`, payload);

    return data.data;
};

export const deleteAppointment = async (
    id: string
): Promise<void> => {
    await api.delete(`/appointments/${id}`);
};