import api from "./axios";
import type { ApiResponse } from "@/types/api";
import type { DashboardData } from "@/types/dashboardTypes";

export const getDashboard = async (): Promise<DashboardData> => {
    const { data } = await api.get<
        ApiResponse<DashboardData>
    >("/dashboard");

    return data.data;
};