import { useQuery } from "@tanstack/react-query";

import { getBills } from "@/api/billing.api";

export const useBills = () => {
    return useQuery({
        queryKey: ["billing"],
        queryFn: getBills,
    });
};