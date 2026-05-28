import React from 'react'
import { X } from 'lucide-react'

const Toast = ({ message, type, onClose }) => {
    const bgColors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
        warning: 'bg-yellow-500',
    }

    return (
        <div className={`${bgColors[type] || 'bg-gray-800'} text-white px-4 py-3 rounded shadow-lg flex items-center gap-3 min-w-[300px] animate-slide-in`}>
            <span className="flex-1">{message}</span>
            <button onClick={onClose} className="hover:bg-white/20 rounded p-1">
                <X size={16} />
            </button>
        </div>
    )
}

export default Toast
