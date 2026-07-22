import type Contact from "../interfaces/Contact";
import apiClient from "./api-client"

export const getAllContacts = async () => {
    const response = await apiClient.get("/contacts/search");
    return response.data;
};

export const getFilterContacts = async () => {}

export const getContactById = async (id: string) => {
    const response = await apiClient.get(`/contact/${id}`)
    return response.data
}

export const createNewContact = async (contact: Contact) => {
    const response = await apiClient.post("/contacts/create", contact)
    return response.data;
}

export const updateContact = async (id: string, contact: Contact) => {
    const response = await apiClient.put(`/contact/${id}`, contact)
    return response.data;
}

export const deleteContact = async (id: string) => {
    const response = await apiClient.delete(`/contact/${id}`)
    return response.data
}