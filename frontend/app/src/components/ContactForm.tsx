import React, { useState } from 'react'
import { useCreateContact } from '../hooks/useCreateContact'
import type Contact from '../interfaces/Contact'
import { useNavigate } from 'react-router-dom'
import { useEmailLabels } from '../hooks/useEmailLabels'
import EmailLabelForm from './EmailLabelForm'

const ContactForm = () => {
  
    const [form, setForm] = useState<Contact>({
        first_name: "",
        second_name: "",
        first_surname: "",
        second_surname: "",
        emails: []
    })
    const {mutate, isPending} = useCreateContact()
    const {data: emailLabels} = useEmailLabels()
    const navigate = useNavigate()

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        mutate(form)
        navigate("/")
    }

    const addEmailField = () => {
        const defaultLabelId = emailLabels?.[0]?.id ?? 1
        setForm({
            ...form,
            emails: [
                ...form.emails,
                { email: "", label_id: defaultLabelId }
            ]
        })
    }

    const handleLabelChange = (index: number, labelId: number) => {
        const updated = [...form.emails]
        updated[index] = { ...updated[index], label_id: labelId }
        setForm({ ...form, emails: updated })
    }

    const handleEmailChange = (index: number, val: string) => {
        const updated = [...form.emails]
        updated[index] = { ...updated[index], email: val }
        setForm({ ...form, emails: updated })
    }

    const removeEmailField = (index: number) => {
        if (form.emails.length > 0) {
            const updated = form.emails.filter((_, i) => i !== index)
            setForm({ ...form, emails: updated })
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="w-full max-w-4xl bg-white rounded-xl shadow-md p-8 border border-slate-100">
                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                First Name
                            </label>
                            <input 
                                type="text"
                                placeholder='First Name'
                                value={form.first_name}
                                onChange={(e) => setForm({...form, first_name: e.target.value})}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors" 
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Second Name
                            </label>
                            <input 
                                type="text"
                                placeholder='Second Name'
                                value={form.second_name}
                                onChange={(e) => setForm({...form, second_name: e.target.value})} 
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors" 
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                First Surname
                            </label>
                            <input 
                                type="text"
                                placeholder='First Surname'
                                value={form.first_surname}
                                onChange={(e) => setForm({...form, first_surname: e.target.value})} 
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors" 
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Second Surname
                            </label>
                            <input 
                                type="text"
                                placeholder='Second Surname'
                                value={form.second_surname}
                                onChange={(e) => setForm({...form, second_surname: e.target.value})} 
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors" 
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-6">
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Email Address(es)
                        </label>
                        <div className="space-y-2">
                            {form.emails.map((email, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <select
                                        value={email.label_id} 
                                        onChange={(e) => handleLabelChange(index, Number(e.target.value))}
                                        className="w-[30%] px-3 py-2 border border-slate-300 rounded-lg"
                                    >
                                        {emailLabels?.map((label: {id:number, name:string}) => (
                                            <option key={label.id} value={label.id}>{label.name}</option>
                                        ))}
                                    </select>
                                    <input
                                        type="email"
                                        value={email.email}
                                        onChange={(e) => handleEmailChange(index, e.target.value)}
                                        className="w-[70%] px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                                    />
                                    {form.emails.length > 0 && (
                                        <button
                                            type="button"
                                            onClick={() => removeEmailField(index)}
                                            className="text-slate-400 hover:text-red-500 font-bold px-1"
                                            title="Remove field"
                                        >
                                            ✕
                                        </button>
                                    )}
                                </div>
                            ))}

                            <div className="flex gap-4 pt-1">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(true)}
                                    className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                                >
                                    + Add another label
                                </button>
                                <button
                                    type="button"
                                    onClick={addEmailField}
                                    className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                                >
                                    + Add another email
                                </button>
                            </div>
                        </div>
                    </div>
                {/* <div className="md:col-span-2 pt-2"> */}
                <div className="flex justify-start gap-3 pt-2">
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-medium transition-colors"
                    >
                        Cancel
                    </button>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                    <button 
                        type="submit"
                        disabled={isPending}
                        className="px-4 py-2 border bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        {isPending ? "Creating..." : "Create"}
                    </button>
                </div>
                </form>

                <EmailLabelForm isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}/>
                
            </div>
        </div>

    
  )
}

export default ContactForm