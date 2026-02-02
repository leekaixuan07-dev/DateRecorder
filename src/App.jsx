import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { FaPlus } from 'react-icons/fa';
import { arrayMove } from '@dnd-kit/sortable';
import DateForm from './components/DateForm';
import Dashboard from './components/Dashboard';
import CalendarView from './components/CalendarView';
import Modal from './components/Modal';

function App() {
  const [records, setRecords] = useState(() => {
    try {
      const saved = localStorage.getItem('dateRecords');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to load records", e);
      return [];
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    localStorage.setItem('dateRecords', JSON.stringify(records));
  }, [records]);

  const addRecord = (newRecord) => {
    setRecords(prev => [newRecord, ...prev]);
    setIsModalOpen(false); // Close modal on success
  };

  const deleteRecord = (id) => {
    setRecords(prev => prev.filter(record => record.id !== id));
  };

  const handleReorder = (oldIndex, newIndex) => {
    setRecords((items) => arrayMove(items, oldIndex, newIndex));
  };

  const handleSort = (criteria) => {
    const sorted = [...records].sort((a, b) => {
      if (criteria === 'date-asc') {
        return new Date(a.date) - new Date(b.date);
      } else if (criteria === 'date-desc') {
        return new Date(b.date) - new Date(a.date);
      } else if (criteria === 'created-asc') {
        return new Date(a.createdAt) - new Date(b.createdAt);
      } else if (criteria === 'created-desc') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return 0;
    });
    setRecords(sorted);
  };

  const openModal = (dateStr = '') => {
    // If a date string is passed (from calendar), use it. otherwise empty.
    // ensure dateStr is formatted YYYY-MM-DD if it comes from helper
    setSelectedDate(dateStr);
    setIsModalOpen(true);
  };

  const handleDateClick = (dateObj) => {
    // Format date object to YYYY-MM-DD for the value input
    const formatted = format(dateObj, 'yyyy-MM-dd');
    openModal(formatted);
  };

  return (
    <div className="app-container">
      <header className="mb-8 text-center" style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-indigo-500 to-cyan-500"
          style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            background: 'linear-gradient(to right, #ec4899, #6366f1, #06b6d4)',
            webkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            marginBottom: '0.5rem'
          }}>
          Date Recorder
        </h1>
        <p className="text-gray-400" style={{ color: 'var(--text-secondary)' }}>
          Track the moments that matter
        </p>
      </header>

      <main style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '5rem' }}>
        <CalendarView records={records} onDateClick={handleDateClick} />

        <Dashboard records={records} onDelete={deleteRecord} onReorder={handleReorder} onSort={handleSort} />
      </main>

      {/* Floating Action Button */}
      <button
        onClick={() => openModal('')}
        className="fixed bottom-8 right-8 btn-primary rounded-full shadow-lg flex items-center justify-center"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '3.5rem',
          height: '3.5rem',
          borderRadius: '50%',
          boxShadow: '0 4px 14px 0 rgba(0,0,0,0.3)',
          zIndex: 40
        }}
        title="Add New Event"
      >
        <FaPlus size={20} />
      </button>

      {/* Modal Form */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="">
        <DateForm onAdd={addRecord} onCancel={() => setIsModalOpen(false)} initialDate={selectedDate} />
      </Modal>
    </div>
  );
}

export default App;
