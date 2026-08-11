import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getPatient,
    createPatient,
    updatePatient,
    deletePatient,
} from "@/api/patient.api";

import type {
    PatientPayload,
} from "@/types/patientTypes";

export const usePatient = (id?: string) => {
    const queryClient = useQueryClient();

    const patientQuery = useQuery({
        queryKey: ["patient", id],
        queryFn: () => getPatient(id!),
        enabled: !!id,
    });

    const createMutation = useMutation({
        mutationFn: createPatient,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["patients"],
            });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: string;
            payload: PatientPayload;
        }) => updatePatient(id, payload),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["patients"],
            });

            queryClient.invalidateQueries({
                queryKey: [
                    "patient",
                    variables.id,
                ],
            });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: deletePatient,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["patients"],
            });
        },
    });

    return {
        patient: patientQuery.data,

        isLoading: patientQuery.isLoading,

        error: patientQuery.error,

        createPatient: createMutation.mutateAsync,
        updatePatient: updateMutation.mutateAsync,
        deletePatient: deleteMutation.mutateAsync,

        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
    };
};