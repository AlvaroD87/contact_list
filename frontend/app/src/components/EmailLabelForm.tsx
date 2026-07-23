import React, { useState } from 'react'
import { useCreateEmailLabel } from '../hooks/useCreateEmailLabel'

const EmailLabelForm = ({isModalOpen, setIsModalOpen}) => {
  
    const [form, setForm] = useState<{name: string}>({name: ""})
    const {mutate, isPending} = useCreateEmailLabel()

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        mutate(form)
        setForm({name: ""})
        setIsModalOpen(false)
    }

    if (!isModalOpen) return null; // Don't render anything if closed

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            
            {/* Modal Container */}
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative animate-in fade-in zoom-in-95 duration-150">
                
                {/* Close Icon Button */}
                <button
                    onClick={() => setIsModalOpen(false)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg transition-colors"
                >
                ✕
                </button>

                {/* Modal Header */}
                <h3 className="text-xl font-bold text-slate-800 mb-1">
                    Label Email Signup
                </h3>
                <p className="text-sm text-slate-500 mb-4">
                    Enter a label that doesn't exist.
                </p>

                {/* Single Input Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Email Label
                    </label>
                    <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({...form, name: e.target.value})}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        autoFocus
                    />
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-2">
                    <button
                        type="button"
                        onClick={() => setIsModalOpen(false)}
                        className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-medium transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors shadow-sm"
                    >
                        {isPending ? "Creating..." : "Create"}
                    </button>
                </div>
                </form>

            </div>
        </div>
    )
}

export default EmailLabelForm