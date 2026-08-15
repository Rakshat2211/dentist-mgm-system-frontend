import api from "./axios";

export interface Doctor {
    _id: string;
    name: string;
    email: string;
    phone?: string;
    role: string;
    isActive: boolean;
}

export const getDoctors = async (): Promise<Doctor[]> => {
    const { data } = await api.get<{ success: boolean; data: Doctor[] }>(
        "/users/doctors"
    );

    return data.data;
};
