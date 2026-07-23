import { useNavigate } from "react-router-dom"
import { useContacts } from "../hooks/useContacts"
import type Contact from "../interfaces/Contact"

const ContactList = () => {

    const navigate = useNavigate()
    const {data: contacts, isLoading, error} = useContacts()

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[200px] text-slate-500">
                Loading contacts...
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                Error loading contacts: {error.message}
            </div>
        )
    }

    return (
    // <div className="w-full">
    //     <table className="w-full table-fixed border-collapse border border-gray-500">
    //         <colgroup>
    //             <col className="w-[35%]" />
    //             <col className="w-[65%]" />
    //         </colgroup>
    //         <thead>
    //             <tr>
    //                 <th className="border border-gray-300 p-2 text-left">Name</th>
    //                 <th className="border border-gray-300 p-2 text-left">Email</th>
    //             </tr>
    //         </thead>
    //         <tbody>
    //             {contacts?.map((contact: Contact) => (
    //                 <tr key={contact.id}>
    //                     <td className="border border-gray-300 p-2 align-top">
    //                         {contact.first_name} {contact.second_name} {contact.first_surname} {contact.second_surname}
    //                     </td>
    //                     <td className="border border-gray-300 p-2 align-top">
    //                         <select className="w-full p-1 border rounded">
    //                             {contact.emails.map((email) => (
    //                                 <option key={email.id} value={email.email}>
    //                                     {email.label.name} - {email.email}
    //                                 </option>
    //                             ))}
    //                         </select>
    //                     </td>
    //                 </tr>
    //             ))} 
    //         </tbody>
    //     </table>
    // </div>

    <div className="w-full max-w-5xl mx-auto p-6">
        {/* Top Bar with Header and Navigation Button */}
        <div className="flex justify-between items-center mb-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Contacts</h1>
                <p className="text-sm text-slate-500">Manage your contact details and associated emails.</p>
            </div>
            
            {/* Button to navigate to the Contact Form */}
            <button
                onClick={() => navigate("/contact/new")} // Adjust this path to match your App router path (e.g., "/create")
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg transition-colors shadow-sm flex items-center gap-2"
            >
                <span>+</span> Add Contact
            </button>
        </div>

        {/* Contacts Table */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
            <table className="w-full table-fixed border-collapse">
                <colgroup>
                    <col className="w-[35%]" />
                    <col className="w-[65%]" />
                </colgroup>
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 text-sm font-semibold">
                    <tr>
                        <th className="p-3 text-left">Name</th>
                        <th className="p-3 text-left">Email Address(es)</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                    {contacts?.map((contact: Contact) => (
                        <tr key={contact.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="p-3 align-top font-medium">
                                {[
                                    contact.first_name,
                                    contact.second_name,
                                    contact.first_surname,
                                    contact.second_surname
                                ]
                                    .filter(Boolean)
                                    .join(" ")}
                            </td>
                            <td className="p-3 align-top">
                                {contact.emails && contact.emails.length > 0 ? (
                                    <select className="w-full p-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                                        {contact.emails.map((emailItem, index) => (
                                            <option key={emailItem.id ?? index} value={emailItem.email}>
                                                {emailItem.label?.name ? `${emailItem.label.name}: ` : ""}
                                                {emailItem.email}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <span className="text-slate-400 text-sm italic">No emails attached</span>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>

  )
}

export default ContactList