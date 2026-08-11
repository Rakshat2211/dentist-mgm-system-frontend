import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getAppointments,
    createAppointment,
    updateAppointment,
    deleteAppointment,
} from "@/api/appointment.api";

export const useAppointments = () =>
    useQuery({
        queryKey: ["appointments"],
        queryFn: getAppointments,
    });

export const useCreateAppointment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createAppointment,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["appointments"],
            });
        },
    });
};

export const useUpdateAppointment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: string;
            payload: Parameters<
                typeof updateAppointment
            >[1];
        }) => updateAppointment(id, payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["appointments"],
            });
        },
    });
};

export const useDeleteAppointment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteAppointment,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["appointments"],
            });
        },
    });
};