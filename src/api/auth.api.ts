import api from "./axios";

export interface LoginPayload {
    email: string;
    password: string;
}

export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
    role?: "Doctor" | "Receptionist";
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    isActive: boolean;
    createdAt: string;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    data: {
        token: string;
        user: User;
    };
}

export const register = async (
    payload: RegisterPayload
): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>(
        "/auth/signup",
        payload
    );

    return data;
};

export const login = async (
    payload: LoginPayload
): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>(
        "/auth/signin",
        payload
    );

    return data;
};

export const getCurrentUser = async () => {
    const { data } = await api.get("/auth/me");

    return data;
};

export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};