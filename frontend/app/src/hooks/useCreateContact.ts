import { useMutation, useQueryClient } from "@tanstack/react-query"
import type Contact from "../interfaces/Contact"
import { createNewContact } from "../api/contactApi"

export const useCreateContact = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (newContact: Contact) => createNewContact(newContact),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["contacts"]})
        }
    })

}