import React from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    MouseSensor,
    TouchSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    SortableContext,
    sortableKeyboardCoordinates,
    rectSortingStrategy,
} from '@dnd-kit/sortable';
import DateCard from './DateCard';
import { SortableItem } from './SortableItem';
import SortControls from './SortControls';

const Dashboard = ({ records, onDelete, onReorder, onSort }) => {
    const sensors = useSensors(
        useSensor(MouseSensor, {
            // Require the mouse to move by 10 pixels before activating
            activationConstraint: {
                distance: 10,
            },
        }),
        useSensor(TouchSensor, {
            // Press delay of 250ms, with tolerance of 5px of movement
            activationConstraint: {
                delay: 250,
                tolerance: 5,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            const oldIndex = records.findIndex((item) => item.id === active.id);
            const newIndex = records.findIndex((item) => item.id === over.id);
            onReorder(oldIndex, newIndex);
        }
    };

    if (records.length === 0) {
        return (
            <div className="text-center py-12" style={{ padding: '3rem 0', textAlign: 'center' }}>
                <p className="text-gray-500 text-lg" style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>
                    No dates recorded yet. Start by adding one above!
                </p>
            </div>
        );
    }

    return (
        <div>
            <div className="flex justify-between items-end mb-4 border-b border-white/10 pb-2"
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                <h2 className="text-xl font-semibold text-white" style={{ fontSize: '1.25rem', color: 'white', margin: 0 }}>
                    Your Timeline
                </h2>
                <SortControls onSort={onSort} />
            </div>

            {/* Download App Banner/Link */}
            <div className="mb-6 flex justify-end" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                <a href="DateRecorder.apk" download className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors" style={{ fontSize: '0.75rem', color: '#22d3ee', display: 'flex', alignItems: 'center', gap: '0.25rem', textDecoration: 'none' }}>
                    <span>📱 Download Android App</span>
                </a>
            </div>
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
            >
                <SortableContext
                    items={records.map(r => r.id)}
                    strategy={rectSortingStrategy}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        {records.map(record => (
                            <SortableItem key={record.id} id={record.id}>
                                <DateCard record={record} onDelete={onDelete} />
                            </SortableItem>
                        ))}
                    </div>
                </SortableContext>
            </DndContext>
        </div>
    );
};

export default Dashboard;
