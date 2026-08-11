import api from "./axios";
import type { ApiResponse } from "@/types/api";

import type {
    Bill,
    BillPayload,
} from "@/types/billingTypes";

export const getBills = async (): Promise<Bill[]> => {
    const { data } = await api.get<
        ApiResponse<Bill[]>
    >("/billing");

    return data.data;
};

export const getBill = async (
    id: string
): Promise<Bill> => {
    const { data } = await api.get<
        ApiResponse<Bill>
    >(`/billing/${id}`);

    return data.data;
};

export const createBill = async (
    payload: BillPayload
): Promise<Bill> => {
    const { data } = await api.post<
        ApiResponse<Bill>
    >("/billing", payload);

    return data.data;
};

export const updateBill = async (
    id: string,
    payload: BillPayload
): Promise<Bill> => {
    const { data } = await api.put<
        ApiResponse<Bill>
    >(`/billing/${id}`, payload);

    return data.data;
};

export const deleteBill = async (
    id: string
): Promise<void> => {
    await api.delete(`/billing/${id}`);
};