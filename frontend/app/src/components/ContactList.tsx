import { useContacts } from "../hooks/useContacts"
import type Contact from "../interfaces/Contact"

const ContactList = () => {

    const {data: contacts, isLoading, error} = useContacts()

    if (isLoading) {return <div>Loading...</div>}
    if (error) {return <div>Error loading contacts: {error.message}</div>}

    return (
    <div className="w-full">
        <table className="w-full table-fixed border-collapse border border-gray-500">
            <colgroup>
                <col className="w-[35%]" />
                <col className="w-[65%]" />
            </colgroup>
            <thead>
                <tr>
                    <th className="border border-gray-300 p-2 text-left">Name</th>
                    <th className="border border-gray-300 p-2 text-left">Email</th>
                </tr>
            </thead>
            <tbody>
                {contacts?.map((contact: Contact) => (
                    <tr key={contact.id}>
                        <td className="border border-gray-300 p-2 align-top">
                            {contact.first_name} {contact.second_name} {contact.first_surname} {contact.second_surname}
                        </td>
                        <td className="border border-gray-300 p-2 align-top">
                            <select className="w-full p-1 border rounded">
                                {contact.emails.map((email) => (
                                    <option key={email.id} value={email.email}>
                                        {email.label.name} - {email.email}
                                    </option>
                                ))}
                            </select>
                        </td>
                    </tr>
                ))} 
            </tbody>
        </table>
    </div>
  )
}

export default ContactList