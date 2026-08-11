import { useQuery } from "@tanstack/react-query";

import { getPatients } from "@/api/patient.api";

export const usePatients = () => {
    return useQuery({
        queryKey: ["patients"],
        queryFn: getPatients,
    });
};