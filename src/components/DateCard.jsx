import React from 'react';
import { calculateRelativeTime, formatDisplayDate } from '../utils/dateUtils';
import { FaCalendarAlt, FaClock } from 'react-icons/fa';

const DateCard = ({ record, onDelete }) => {
    const relativeTime = calculateRelativeTime(record.date);
    const isPast = relativeTime.includes('ago') || relativeTime === 'Yesterday' || relativeTime === 'Today';

    return (
        <div className="glass-card p-6 relative group animate-fade-in" style={{ padding: '1.5rem' }}>
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold text-white mb-1" style={{ fontSize: '1.25rem' }}>{record.title}</h3>
                    <p className="text-sm text-gray-400 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                        <FaCalendarAlt /> {record.date}
                    </p>
                </div>
                <button
                    onClick={() => onDelete(record.id)}
                    className="text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-300 cursor-pointer"
                    style={{ background: 'transparent', border: 'none', fontSize: '1.2rem' }}
                    title="Delete Record"
                >
                    &times;
                </button>
            </div>

            <div className="mt-4">
                <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-indigo-500"
                    style={{
                        fontSize: '2rem',
                        background: isPast ? 'linear-gradient(to right, #ec4899, #8b5cf6)' : 'linear-gradient(to right, #3b82f6, #06b6d4)',
                        webkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent'
                    }}>
                    {relativeTime}
                </div>
                <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-semibold" style={{ color: 'var(--text-muted)' }}>
                    {isPast ? 'Elapsed' : 'Remaining'}
                </p>
            </div>

            {record.description && (
                <p className="mt-4 text-gray-300 text-sm border-t border-white/10 pt-3" style={{ marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '0.75rem', color: 'var(--text-secondary)' }}>
                    {record.description}
                </p>
            )}
        </div>
    );
};

export default DateCard;
