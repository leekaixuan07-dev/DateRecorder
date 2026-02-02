import React, { useState } from 'react';
import Calendar from 'react-calendar';
import { isSameDay, parseISO } from 'date-fns';
// Note: We'll import the default styles but override them in our index.css for the premium look
import 'react-calendar/dist/Calendar.css';

const CalendarView = ({ records, onDateClick }) => {
    const [date, setDate] = useState(new Date());

    const handleDateChange = (newDate) => {
        setDate(newDate);
        // Open the add modal for this specific date
        onDateClick(newDate);
    };

    const tileContent = ({ date, view }) => {
        if (view === 'month') {
            // Check if there are any records for this day
            const hasEvent = records.some(record => isSameDay(parseISO(record.date), date));
            if (hasEvent) {
                return (
                    <div className="flex justify-center mt-1" style={{ display: 'flex', justifyContent: 'center', marginTop: '2px' }}>
                        <div className="w-1.5 h-1.5 rounded-full bg-pink-500" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-secondary)' }}></div>
                    </div>
                );
            }
        }
        return null;
    };

    return (
        <div className="calendar-container glass-card p-4 mb-8" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <Calendar
                onChange={handleDateChange}
                value={date}
                tileContent={tileContent}
                className="custom-calendar"
            />
        </div>
    );
};

export default CalendarView;
