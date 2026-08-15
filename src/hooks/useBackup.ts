import { useMutation } from "@tanstack/react-query";

import {
    downloadBackup,
    importBackup,
} from "@/api/backup.api";

export const useBackup = () => {
    const downloadMutation = useMutation({
        mutationFn: downloadBackup,
    });

    const importMutation = useMutation({
        mutationFn: importBackup,
    });

    return {
        downloadBackup: downloadMutation.mutateAsync,
        downloading: downloadMutation.isPending,
        downloadError: downloadMutation.error,
        importBackup: importMutation.mutateAsync,
        restoring: importMutation.isPending,
        restoreError: importMutation.error,
    };
};