'use client';

import React from 'react';
import { 
  Plus,
  GitCommit,
  Globe,
  Circle,
  Clock4,
  CheckCircle2
} from 'lucide-react';
import { INITIAL_PROJECTS } from '../../data/mockData';

export const OverviewView = () => {
  const ST = [
    { id: 'back', label: 'Backlog', count: 8, pct: 17 },
    { id: 'todo', label: 'To Do', count: 17, pct: 35 },
    { id: 'prog', label: 'In Progress', count: 8, pct: 17 },
    { id: 'rev', label: 'Review', count: 6, pct: 13 },
    { id: 'done', label: 'Done', count: 9, pct: 19 }
  ];
  const C = ['#6b6b66', '#a8a8a0', 'var(--am)', 'var(--v)', 'var(--gr)'];

  const W = [
    { av: 'JC', name: 'John', loads: [1, 5, 1, 1] },
    { av: 'EW', name: 'Emma', loads: [1, 4, 3, 0] },
    { av: 'AM', name: 'Alex', loads: [1, 4, 1, 1] },
    { av: 'SC', name: 'Sarah', loads: [2, 1, 0, 2] },
    { av: 'PP', name: 'Priya', loads: [1, 1, 1, 1] }
  ];

  const getAvColor = (av: string) => {
    switch (av) {
      case 'AM': return 'i';
      case 'SC': return 'p';
      case 'JC': return 'b';
      case 'EW': return 'g';
      case 'PP': return 'a';
      case 'ML': return 'v';
      case 'LF': return 'g';
      case 'EV': return 'g';
      default: return 'i';
    }
  };

  const getStatusIcon = (st: string) => {
    switch (st) {
      case 'todo': return <Circle style={{width: 17, height: 17, color: 'var(--mu)'}} />;
      case 'back': return <Circle style={{width: 17, height: 17, color: 'var(--mu)', strokeDasharray: '2.5 3'}} />;
      case 'prog': return <Clock4 style={{width: 17, height: 17, color: 'var(--am)'}} />;
      case 'rev': return <CheckCircle2 style={{width: 17, height: 17, color: 'var(--v)'}} />;
      case 'done': return <CheckCircle2 style={{width: 17, height: 17, color: 'var(--gr)'}} />;
      default: return <Circle style={{width: 17, height: 17, color: 'var(--mu)'}} />;
    }
  };

  return (
    <div className="pg">
      <div className="gh">
        <div>
          <h1>Workspace overview</h1>
          <p>Health of every project in Gr8r Studio.</p>
        </div>
        <span className="sp"></span>
        <button className="bt"><GitCommit style={{width: 15}} />Timeline</button>
        <button className="bt p"><Plus style={{width: 16}} />New project</button>
      </div>
      
      <div className="stats">
        <div><span>Projects</span><b>6</b><small>1 completed</small></div>
        <div><span>Tasks</span><b>48</b><small>39 open</small></div>
        <div><span>Completion rate</span><b>19%</b><small>across all projects</small></div>
        <div><span>Members</span><b>8</b><small>1 pending invite</small></div>
      </div>
      
      <div className="cols">
        <div className="card">
          <div className="ch">Portfolio</div>
          <table>
            <thead>
              <tr>
                <th>Project</th>
                <th>Lead</th>
                <th>Status</th>
                <th>Progress</th>
                <th>Open</th>
                <th>Overdue</th>
                <th>Due</th>
              </tr>
            </thead>
            <tbody>
              {INITIAL_PROJECTS.slice(0, 5).map((p, i) => {
                const leadAv = ['SC', 'AM', 'JC', 'PP', 'SC'][i];
                const leadName = ['Sarah', 'Alex', 'John', 'Priya', 'Sarah'][i];
                const openCount = [14, 6, 8, 6, 5][i];
                const overdueCount = [1, 0, 0, 1, 0][i];
                
                return (
                  <tr key={p.id}>
                    <td>
                      <div className="pn">
                        <i className={`ib t-${p.colorTag}`}><Globe style={{width: 16}} /></i>
                        {p.name}
                      </div>
                    </td>
                    <td>
                      <span style={{ display: 'flex', gap: 8, alignItems: 'center', color: 'var(--t2)' }}>
                        <div className={`av t-${getAvColor(leadAv)}`}>{leadAv}</div>
                        {leadName}
                      </span>
                    </td>
                    <td>
                      <span className="pill">
                        <i className="sd" style={{background: p.status === 'prog' ? '#4f7cf0' : p.status === 'risk' ? '#e5534b' : '#8a8a85'}}></i>
                        {p.status === 'prog' ? 'In Progress' : p.status === 'risk' ? 'At Risk' : 'Planning'}
                      </span>
                    </td>
                    <td>
                      <div className="pb">
                        <div style={{ width: 110, flex: 'none' }}>
                          <i style={{ width: `${p.pct}%`, background: p.pct === 100 ? 'var(--gr)' : '' }}></i>
                        </div>
                        {p.pct}%
                      </div>
                    </td>
                    <td style={{ fontWeight: 600 }}>{openCount}</td>
                    <td style={{ color: overdueCount ? 'var(--rd)' : 'var(--mu)' }}>{overdueCount}</td>
                    <td style={{ whiteSpace: 'normal', width: 50 }}>{p.due}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        <div>
          <div className="card">
            <div className="ch">Tasks by status</div>
            <div style={{ padding: '0 18px 12px' }}>
              <div className="seg" style={{ height: 12, borderRadius: 6, marginBottom: 12 }}>
                {ST.map((s, i) => (
                  <i key={i} style={{ flex: s.count, background: C[i] }}></i>
                ))}
              </div>
              {ST.map((s, i) => (
                <div key={i} className="leg">
                  {getStatusIcon(s.id)}
                  <span>{s.label}</span>
                  <em>{s.count}</em>
                  <u>{s.pct}%</u>
                </div>
              ))}
            </div>
          </div>
          
          <div className="card">
            <div className="ch">
              Workload
              <span className="sp"></span>
              <small>Open tasks per person</small>
            </div>
            <div style={{ padding: '0 18px 14px' }}>
              {W.map((w, wi) => {
                const n = w.loads.reduce((a, b) => a + b, 0);
                return (
                  <div key={wi} className="leg">
                    <div className={`av t-${getAvColor(w.av)}`}>{w.av}</div>
                    <span style={{ flex: 'none', width: 60 }}>{w.name}</span>
                    <div style={{ flex: 1, height: 10, background: 'var(--trk)', borderRadius: 5, overflow: 'hidden' }}>
                      <div className="seg" style={{ width: `${(n / 8) * 100}%`, borderRadius: 0 }}>
                        {w.loads.map((c, i) => (
                          <i key={i} style={{ flex: c, background: C[i] }}></i>
                        ))}
                      </div>
                    </div>
                    <em style={{ width: 20, marginLeft: 8 }}>{n}</em>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
