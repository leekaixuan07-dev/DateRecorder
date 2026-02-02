import React, { useState, useEffect } from 'react';
import { FaPlus } from 'react-icons/fa';

const DateForm = ({ onAdd, onCancel, initialDate = '' }) => {
    const [title, setTitle] = useState('');
    const [date, setDate] = useState(initialDate);
    const [description, setDescription] = useState('');

    // Update date if initialDate changes (e.g. user clicks a different day)
    useEffect(() => {
        if (initialDate) setDate(initialDate);
    }, [initialDate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !date) return;

        onAdd({
            id: Date.now(),
            title,
            date,
            description,
            createdAt: new Date().toISOString()
        });

        // Reset form
        setTitle('');
        setDate('');
        setDescription('');
    };

    return (
        <form onSubmit={handleSubmit} className="animate-fade-in" style={{ padding: '0.5rem' }}>
            <h2 className="text-2xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400"
                style={{
                    marginBottom: '1.5rem',
                    textAlign: 'center',
                    fontSize: '1.5rem',
                    background: 'linear-gradient(to right, #818cf8, #22d3ee)',
                    webkitBackgroundClip: 'text',
                    color: 'transparent'
                }}>
                New Memory
            </h2>

            <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                    <label htmlFor="title">Event Title</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., First Day of School"
                        required
                        autoFocus
                    />
                </div>

                <div>
                    <label htmlFor="date">Date</label>
                    <input
                        type="date"
                        id="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="description">Description (Optional)</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="What made this day special?"
                        rows="3"
                    />
                </div>

                <div className="flex gap-4 mt-6" style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-colors font-semibold"
                        style={{
                            flex: 1,
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid var(--glass-border)',
                            color: 'var(--text-secondary)',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            padding: '0.8rem'
                        }}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={handleSubmit}
                        className="btn-primary flex-1 flex items-center justify-center gap-2"
                        style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                    >
                        <FaPlus /> Record
                    </button>
                </div>
            </div>
        </form>
    );
};

export default DateForm;
