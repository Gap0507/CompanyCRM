'use client';

import React from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  ArrowUpDown, 
  MoreHorizontal, 
  Calendar,
  Circle,
  Clock4,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import { INITIAL_MY_TASKS } from '../../data/mockData';

export const TasksView = () => {
  const Dot = ({ color }: { color: string }) => (
    <i style={{width: 8, height: 8, borderRadius: 2, background: `var(--${color})`, flex: 'none'}}></i>
  );

  const getStatusIcon = (st: string) => {
    switch (st) {
      case 'todo': return <Circle style={{width: 16, height: 16, color: 'var(--mu)'}} />;
      case 'prog': return <Clock4 style={{width: 16, height: 16, color: 'var(--am)'}} />;
      case 'rev': return <CheckCircle2 style={{width: 16, height: 16, color: 'var(--v)'}} />;
      case 'done': return <CheckCircle2 style={{width: 16, height: 16, color: 'var(--gr)'}} />;
      default: return <Circle style={{width: 16, height: 16, color: 'var(--mu)'}} />;
    }
  };

  const getPri = (pr: string) => {
    if (pr === 'Urgent') return <span className="ex">!</span>;
    let cls = 'm';
    if (pr === 'High') cls = 'h';
    if (pr === 'Low') cls = 'l';
    return <span className={`bars ${cls}`}><i></i><i></i><i></i></span>;
  };

  return (
    <div className="pg w" style={{ overflowY: 'auto' }}>
      <div className="gh">
        <div>
          <h1>Tasks</h1>
          <p>Every task across 6 projects.</p>
        </div>
        <span className="sp"></span>
        <button className="bt p"><Plus style={{width: 16}} />New task</button>
      </div>

      <div className="tbar" style={{ marginTop: 32 }}>
        <div className="inp">
          <Search style={{width: 16}} />Search tasks
        </div>
        <div className="sel">
          Filter<ChevronDown style={{width: 14, color: 'var(--mu)'}} />
        </div>
        <div className="sel">
          Sort<ChevronDown style={{width: 14, color: 'var(--mu)'}} />
        </div>
      </div>

      <div className="tk h pl">
        <div></div>
        <div>Task</div>
        <div>Status</div>
        <div>Assignee</div>
        <div>Priority</div>
        <div>Due date</div>
        <div>Project</div>
        <div></div>
      </div>

      {INITIAL_MY_TASKS.map((t, i) => (
        <div key={t.id} className="tk pl">
          <div><span className="cb"></span></div>
          <div>
            <code>{t.id}</code>
            {t.title}
          </div>
          <div>
            {getStatusIcon('todo')}
            To Do
          </div>
          <div>
            <div className={`av t-${i % 2 === 0 ? 'i' : 'p'}`}>
              {i % 2 === 0 ? 'AM' : 'SC'}
            </div>
            {i % 2 === 0 ? 'Alex Morgan' : 'Sarah Chen'}
          </div>
          <div>
            {getPri(t.priority)}
            {t.priority}
          </div>
          <div className={t.dueDate ? '' : 'mu'}>
            <Calendar style={{width: 15}} />
            {t.dueDate || 'Set date'}
          </div>
          <div>
            <Dot color={t.colorTag} />
            {t.project}
          </div>
          <div className="mu">
            <MoreHorizontal style={{width: 16}} />
          </div>
        </div>
      ))}
    </div>
  );
};
