import apiClient from "./api-client"

export const getAllContacts = async () => {
    const response = await apiClient.get("/contacts/search");
    return response.data;
};
