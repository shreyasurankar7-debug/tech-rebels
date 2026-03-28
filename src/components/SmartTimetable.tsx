import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, Plus, Trash2, Calendar, ChevronLeft } from 'lucide-react';
import { TimetableEntry } from '../types';

interface SmartTimetableProps {
  onBack: () => void;
}

export default function SmartTimetable({ onBack }: SmartTimetableProps) {
  const [entries, setEntries] = useState<TimetableEntry[]>([]);
  const [newEntry, setNewEntry] = useState<Partial<TimetableEntry>>({
    type: 'college',
    startTime: '09:00',
    endTime: '16:00',
    label: ''
  });

  const addEntry = () => {
    if (!newEntry.label) return;
    const entry: TimetableEntry = {
      id: Math.random().toString(36).substr(2, 9),
      type: newEntry.type as any,
      startTime: newEntry.startTime!,
      endTime: newEntry.endTime!,
      label: newEntry.label!
    };
    setEntries([...entries, entry]);
    setNewEntry({ ...newEntry, label: '' });
  };

  const removeEntry = (id: string) => {
    setEntries(entries.filter(e => e.id !== id));
  };

  const generateStudySchedule = () => {
    // Basic logic: Find gaps and suggest study sessions
    const sorted = [...entries].sort((a, b) => a.startTime.localeCompare(b.startTime));
    const studySessions: TimetableEntry[] = [];
    
    // Simple logic: Add a 2-hour study session after the last entry if before 10 PM
    if (sorted.length > 0) {
      const last = sorted[sorted.length - 1];
      const [h, m] = last.endTime.split(':').map(Number);
      const startH = h + 1;
      if (startH < 22) {
        studySessions.push({
          id: 'study-1',
          type: 'study',
          startTime: `${startH.toString().padStart(2, '0')}:00`,
          endTime: `${(startH + 2).toString().padStart(2, '0')}:00`,
          label: 'Study: Review Today\'s Lessons 📚'
        });
      }
    } else {
      studySessions.push({
        id: 'study-default',
        type: 'study',
        startTime: '18:00',
        endTime: '20:00',
        label: 'Study: Core Topics 📖'
      });
    }

    return studySessions;
  };

  const studySessions = generateStudySchedule();

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-4xl mx-auto py-20 px-6 space-y-12"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-5xl font-bold italic text-white flex items-center gap-4">
          Smart Timetable 📅
        </h2>
        <button onClick={onBack} className="text-zinc-500 hover:text-white italic flex items-center gap-2">
          <ChevronLeft size={20} /> Back
        </button>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-6">
        <h3 className="text-2xl font-bold italic text-white">Add Your Schedule 🕒</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select 
            value={newEntry.type}
            onChange={e => setNewEntry({ ...newEntry, type: e.target.value as any })}
            className="bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white italic"
          >
            <option value="college">College 🏛️</option>
            <option value="school">School 🏫</option>
            <option value="tuition">Tuition 📖</option>
          </select>
          <input 
            type="text"
            placeholder="Label (e.g. Morning Session)"
            value={newEntry.label}
            onChange={e => setNewEntry({ ...newEntry, label: e.target.value })}
            className="bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white italic"
          />
          <div className="flex gap-2">
            <input 
              type="time"
              value={newEntry.startTime}
              onChange={e => setNewEntry({ ...newEntry, startTime: e.target.value })}
              className="bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white italic flex-1"
            />
            <input 
              type="time"
              value={newEntry.endTime}
              onChange={e => setNewEntry({ ...newEntry, endTime: e.target.value })}
              className="bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white italic flex-1"
            />
          </div>
          <button 
            onClick={addEntry}
            className="bg-purple-600 hover:bg-purple-500 text-white p-3 rounded-xl flex items-center justify-center gap-2 font-bold italic"
          >
            <Plus size={20} /> Add
          </button>
        </div>

        <div className="space-y-4 mt-8">
          {entries.map(entry => (
            <div key={entry.id} className="bg-zinc-800 p-4 rounded-2xl flex justify-between items-center border border-zinc-700">
              <div className="flex items-center gap-4">
                <div className="bg-zinc-700 p-3 rounded-xl text-zinc-300">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-white font-bold italic">{entry.label}</p>
                  <p className="text-zinc-500 text-sm italic">{entry.startTime} - {entry.endTime} ({entry.type})</p>
                </div>
              </div>
              <button onClick={() => removeEntry(entry.id)} className="text-zinc-500 hover:text-red-400 p-2">
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-6">
        <h3 className="text-2xl font-bold italic text-white flex items-center gap-2">
          Generated Study Plan ✨
        </h3>
        <p className="text-zinc-500 italic">Based on your schedule, here is when you should study:</p>
        <div className="space-y-4">
          {studySessions.map(session => (
            <div key={session.id} className="bg-purple-900/20 border border-purple-500/30 p-6 rounded-2xl flex items-center gap-4">
              <div className="bg-purple-600 p-3 rounded-xl text-white">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-white font-bold italic text-lg">{session.label}</p>
                <p className="text-purple-400 italic">{session.startTime} - {session.endTime}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
