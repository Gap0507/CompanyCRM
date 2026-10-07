'use client';

import React from 'react';
import { 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  CheckCircle2,
  Circle,
  Clock4
} from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

export const CalendarView = () => {
  const { setIsNewTaskOpen } = useNavigation();
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const CAL = [
    [{ type: 'd', title: 'Crash reporting set…', av: 'ML', col: 'b' }],
    [],
    [{ type: 'd', title: 'Campaign brief', av: 'PP', col: 'p' }],
    [{ type: 'd', title: 'Footer and legal pa…', av: 'PP', col: 'a' }],
    [{ type: 'd', title: 'Color tokens v2', av: 'SC', col: 'v' }],
    [{ type: 'e', time: '11:00', title: 'Campaign kickoff', col: 'p' }, { type: 'd', title: 'Fix broken anchor li…', av: 'JC', col: 'i' }],
    [{ type: 'u', title: 'Budget approval', av: 'AM', col: 'p' }],
    [{ type: 'u', title: 'Design mobile onbo…', av: 'EW', col: 'b' }],
    [{ type: 'e', time: '15:00', title: 'Launch sync', col: 'i' }, { type: 'm', title: 'Finalize navigation', av: 'JC', col: 'i' }, { type: 'm', title: 'Triage beta tester fe…', av: 'AM', col: 'b' }],
    [{ type: 'e', time: '10:00', title: 'Design review', col: 'i' }, { type: 'l', title: 'Create homepage w…', av: 'SC', col: 'i' }, { type: 'u', title: 'Crash on Android 12…', av: 'JC', col: 'b' }, '+1 more'],
    [{ type: 'l', title: 'Image optimization …', av: 'ML', col: 'i' }, { type: 'l', title: 'Weekly design sync …', av: 'AM', col: 'i' }, { type: 'm', title: 'Biometric sign-in', av: 'JC', col: 'b' }, '+1 more'],
    [{ type: 'm', title: 'Design responsive n…', av: 'EW', col: 'i' }, { type: 'u', title: 'Launch readiness c…', av: 'AM', col: 'a' }],
    [{ type: 'm', title: 'Onboarding flow pr…', av: 'EW', col: 'b' }, { type: 'm', title: 'Landing page copy', av: 'PP', col: 'p' }],
    [{ type: 'e', time: '09:30', title: 'Sprint planning', col: 'i' }, { type: 'u', title: 'Offline mode sync', av: 'JC', col: 'b' }, { type: 'l', title: 'Button component a…', av: 'SC', col: 'v' }]
  ];

  return (
    <div className="pg" style={{ padding: '34px 0 40px', overflowY: 'auto' }}>
      <div className="gh" style={{ padding: '0 32px 34px' }}>
        <div>
          <h1>Calendar</h1>
          <p>Deadlines and events across every project.</p>
        </div>
        <span className="sp"></span>
        <button className="bt p" onClick={() => setIsNewTaskOpen(true)}>
          <Plus style={{width: 16}} />New task
        </button>
      </div>

      <div className="cn">
        <button className="bt">Today</button>
        <div className="ib2"><ChevronLeft style={{width: 16}} /></div>
        <div className="ib2"><ChevronRight style={{width: 16}} /></div>
        <h3>October 2026</h3>
        
        <div className="lgd">
          <span><i style={{background: 'var(--i)'}}></i>Website Redesign</span>
          <span><i style={{background: 'var(--p)'}}></i>Marketing Campaign</span>
          <span><i style={{background: 'var(--a)'}}></i>Product Launch</span>
          <span><i style={{background: 'var(--b)'}}></i>Mobile App</span>
          <span><i style={{background: 'var(--v)'}}></i>Design System</span>
        </div>
      </div>

      <div className="cg">
        {days.map((d) => (
          <div key={d} className="wd">{d}</div>
        ))}
        
        {Array.from({ length: 35 }).map((_, i) => {
          const dayNum = ((i + 27) % 31) + 1;
          const isToday = i === 8; // October 6th (Tue)
          const events = CAL[i] || [];
          
          return (
            <div key={i} className="cc" style={{ opacity: i < 3 ? 0.4 : 1 }}>
              <div className={`dn ${isToday ? 'td' : ''}`}>{dayNum}</div>
              
              {events.map((ev: any, evIdx: number) => {
                if (typeof ev === 'string') {
                  return <div key={evIdx} className="mr2">{ev}</div>;
                }
                
                const getIcon = () => {
                  if (ev.type === 'd') return <CheckCircle2 style={{width: 13, color: 'var(--gr)'}} />;
                  if (ev.type === 'u' || ev.type === 'm' || ev.type === 'l') return <Circle style={{width: 13, color: 'var(--mu)'}} />;
                  return null;
                };

                return (
                  <div 
                    key={evIdx} 
                    className={`ev ${ev.type === 'e' ? 'e' : ''} ${ev.type === 'd' ? 'dn2' : ''}`}
                    style={{ '--c': `var(--${ev.col})` } as any}
                  >
                    {ev.type === 'e' ? <em>{ev.time}</em> : getIcon()}
                    <span>{ev.title}</span>
                    {ev.av && <div className={`av t-${ev.col}`}>{ev.av}</div>}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};
