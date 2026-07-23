import React, { useState } from 'react'
import { useCreateEmailLabel } from '../hooks/useCreateEmailLabel'

const EmailLabelForm = ({isModalOpen, setIsModalOpen}) => {
  
    const [form, setForm] = useState<{name: string}>({name: ""})
    const {mutate, isPending, isError, error, reset} = useCreateEmailLabel()

    // Extract the backend message: "Label already exist"
    // Fall back to error.message, or a default string if undefined
    const errorMessage = 
        error?.response?.data?.detail || 
        error?.message || 
        "An unexpected error occurred."


    const handleClose = () => {
        setForm({ name: "" })
        reset() // Clear mutation error state when closing
        setIsModalOpen(false)
    }


    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        // Reset previous error before submitting again
        reset()

        mutate(form, {
            onSuccess: () => {
                setForm({ name: "" })
                setIsModalOpen(false)
            }
            // onError is handled automatically by TanStack Query setting 'isError' to true
        })
    }

    if (!isModalOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            
            {/* Modal Container */}
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative animate-in fade-in zoom-in-95 duration-150">
                
                {/* Close Icon Button */}
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg transition-colors"
                >
                ✕
                </button>

                {/* Modal Header */}
                <h3 className="text-xl font-bold text-slate-800 mb-1">
                    Add Email Label
                </h3>
                <p className="text-sm text-slate-500 mb-4">
                    Enter a label that doesn't exist yet.
                </p>

                {/* 2. Error Card Banner */}
                {isError && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-start gap-2">
                        <span className="font-bold text-red-500">⚠️</span>
                        <div>
                            <p className="font-semibold">Label creation failed</p>
                            <p className="text-xs text-red-600 mt-0.5">
                                {errorMessage}
                            </p>
                        </div>
                    </div>
                )}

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
                        onChange={(e) => {
                            if (isError) reset() // Clear error card when typing new value
                            setForm({ ...form, name: e.target.value })
                        }}
                        placeholder="e.g., Work, Personal, Billing"
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                            isError 
                                ? "border-red-400 focus:ring-red-500 focus:border-red-500 bg-red-50/30" 
                                : "border-slate-300 focus:ring-indigo-500 focus:border-indigo-500"
                        }`}
                        autoFocus
                    />
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-2">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-medium transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isPending}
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