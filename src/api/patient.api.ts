import type { ApiResponse } from "@/types/api";
import api from "./axios";

import type {
    Patient,
    PatientPayload,
} from "@/types/patientTypes";

export const getPatients = async (): Promise<
    Patient[]
> => {
    const { data } = await api.get<
        ApiResponse<Patient[]>
    >("/patients");

    return data.data;
};

export const getPatient = async (
    id: string
): Promise<Patient> => {
    const { data } = await api.get<
        ApiResponse<Patient>
    >(`/patients/${id}`);

    return data.data;
};

export const createPatient = async (
    payload: PatientPayload
): Promise<Patient> => {
    const { data } = await api.post<
        ApiResponse<Patient>
    >("/patients", payload);

    return data.data;
};

export const updatePatient = async (
    id: string,
    payload: PatientPayload
): Promise<Patient> => {
    const { data } = await api.put<
        ApiResponse<Patient>
    >(`/patients/${id}`, payload);

    return data.data;
};

export const deletePatient = async (
    id: string
): Promise<void> => {
    await api.delete(`/patients/${id}`);
};