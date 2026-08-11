import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createBill,
    updateBill,
    deleteBill,
} from "@/api/billing.api";

export const useBill = () => {
    const queryClient = useQueryClient();

    const create = useMutation({
        mutationFn: createBill,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["billing"],
            });
        },
    });

    const update = useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: string;
            payload: any;
        }) => updateBill(id, payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["billing"],
            });
        },
    });

    const remove = useMutation({
        mutationFn: deleteBill,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["billing"],
            });
        },
    });

    return {
        createBill: create.mutateAsync,
        updateBill: update.mutateAsync,
        deleteBill: remove.mutateAsync,

        isCreating: create.isPending,
        isUpdating: update.isPending,
        isDeleting: remove.isPending,
    };
};