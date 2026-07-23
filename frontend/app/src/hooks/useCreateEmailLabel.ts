import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createNewEmailLabel } from "../api/contactApi"

export const useCreateEmailLabel = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (newLabel: {name: string}) => createNewEmailLabel(newLabel),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["emailLabels"]})
        }
    })
}