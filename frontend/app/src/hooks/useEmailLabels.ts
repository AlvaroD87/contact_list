import { useQuery } from "@tanstack/react-query"
import { getAllEmailLabels } from "../api/contactApi"

export const useEmailLabels = () => {
    return useQuery({
        queryKey: ["emailLabels"],
        queryFn: getAllEmailLabels,
    });
};