import React from 'react';
import { FaSortAmountDown, FaSortAmountUp, FaCalendarAlt, FaClock } from 'react-icons/fa';

const SortControls = ({ onSort }) => {
    return (
        <div className="flex gap-2" style={{ display: 'flex', gap: '0.5rem' }}>
            <select
                onChange={(e) => onSort(e.target.value)}
                className="bg-transparent border border-white/10 rounded-lg text-sm text-gray-300 focus:outline-none focus:border-indigo-500"
                style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text-secondary)',
                    padding: '0.5rem 1rem',
                    outline: 'none',
                    cursor: 'pointer'
                }}
            >
                <option value="date-asc" style={{ background: '#1e293b' }}>📅 Date (Oldest First)</option>
                <option value="date-desc" style={{ background: '#1e293b' }}>📅 Date (Newest First)</option>
                <option value="created-desc" style={{ background: '#1e293b' }}>⏱️ Added Newly</option>
                <option value="created-asc" style={{ background: '#1e293b' }}>⏱️ Added Oldest</option>
            </select>
        </div>
    );
};

export default SortControls;
