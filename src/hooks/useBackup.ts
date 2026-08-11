import { useMutation } from "@tanstack/react-query";

import { downloadBackup } from "@/api/backup.api";

export const useBackup = () => {
    const mutation = useMutation({
        mutationFn: downloadBackup,
    });

    return {
        downloadBackup: mutation.mutateAsync,
        downloading: mutation.isPending,
        error: mutation.error,
    };
};