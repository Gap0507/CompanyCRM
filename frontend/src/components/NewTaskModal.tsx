'use client';

import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { X, Check } from 'lucide-react';

export const NewTaskModal = () => {
  const { isNewTaskOpen, setIsNewTaskOpen, selectedProject } = useNavigation();
  const [taskName, setTaskName] = useState('');
  const [priority, setPriority] = useState('Medium');

  if (!isNewTaskOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim()) return;
    setIsNewTaskOpen(false);
    setTaskName('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[var(--card)] border border-[var(--bd)] w-full max-w-lg rounded-xl shadow-2xl overflow-hidden p-6 text-[var(--tx)]">
        <div className="flex items-center justify-between pb-4 border-b border-[var(--bd)] mb-4">
          <h2 className="text-lg font-bold">Create New Task</h2>
          <button 
            onClick={() => setIsNewTaskOpen(false)}
            className="text-[var(--mu)] hover:text-[var(--tx)] p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--t3)] mb-1">Task Title</label>
            <input 
              type="text" 
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              placeholder="e.g. Update design system tokens"
              className="w-full bg-[var(--el)] border border-[var(--bd)] rounded-lg px-3.5 py-2 text-sm text-[var(--tx)] placeholder-[var(--mu)] outline-none focus:border-[var(--ac)] transition-colors"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--t3)] mb-1">Project</label>
              <div className="w-full bg-[var(--el)] border border-[var(--bd)] rounded-lg px-3.5 py-2 text-xs font-medium text-[var(--t2)]">
                {selectedProject}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--t3)] mb-1">Priority</label>
              <select 
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full bg-[var(--el)] border border-[var(--bd)] rounded-lg px-3.5 py-2 text-xs font-medium text-[var(--tx)] outline-none"
              >
                <option value="Urgent">Urgent</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--bd)]">
            <button 
              type="button" 
              onClick={() => setIsNewTaskOpen(false)}
              className="px-4 py-2 rounded-lg text-xs font-medium text-[var(--t3)] hover:text-[var(--tx)] hover:bg-[var(--hv)] transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-4 py-2 bg-[var(--ac)] text-[var(--acf)] rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <Check className="w-4 h-4" />
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
