import React, { useState } from 'react'
import { useCreateContact } from '../hooks/useCreateContact'
import type Contact from '../interfaces/Contact'
import { useNavigate } from 'react-router-dom'

const ContactForm = () => {
  
    const [form, setForm] = useState<Contact>({
        id: "",
        first_name: "",
        second_name: "",
        first_surname: "",
        second_surname: "",
        emails: []
    })
    const {mutate, isPending} = useCreateContact()
    const navigate = useNavigate()

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        mutate(form)
        // setForm({})
        navigate("/")
    }

    return (
    <form
        onSubmit={handleSubmit}
    >
        <input 
            type="text"
            placeholder='First Name'
            value={form.first_name}
            onChange={(e) => setForm({...form, first_name: e.target.value})} 
        />
        <input 
            type="text"
            placeholder='Second Name'
            value={form.second_name}
            onChange={(e) => setForm({...form, second_name: e.target.value})} 
        />
        <input 
            type="text"
            placeholder='First Surname'
            value={form.first_surname}
            onChange={(e) => setForm({...form, first_surname: e.target.value})} 
        />
        <input 
            type="text"
            placeholder='Second Surname'
            value={form.second_surname}
            onChange={(e) => setForm({...form, second_surname: e.target.value})} 
        />
        <button 
            type="submit"
            disabled={isPending}
        >
            {isPending ? "Creating..." : "Create"}
        </button>
    </form>
  )
}

export default ContactForm