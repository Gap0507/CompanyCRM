'use client';

import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { 
  Plus,
  Search,
  ChevronDown,
  LayoutGrid,
  List,
  Table,
  Globe,
  Star,
  Lock,
  ListTodo,
  Calendar,
  Clock,
  Rocket,
  Smartphone,
  Megaphone,
  Box,
  Component
} from 'lucide-react';
import { INITIAL_PROJECTS } from '../../data/mockData';

export const ProjectsView = () => {
  const { openProject } = useNavigation();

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

  const getProjectIcon = (name: string) => {
    if (name.includes('Mobile')) return <Smartphone style={{width: 16}} />;
    if (name.includes('Marketing')) return <Megaphone style={{width: 16}} />;
    if (name.includes('Product Launch')) return <Rocket style={{width: 16}} />;
    if (name.includes('Design System')) return <Component style={{width: 16}} />;
    if (name.includes('Customer Portal')) return <Box style={{width: 16}} />;
    return <Globe style={{width: 16}} />;
  };

  const Stk = ({ members }: { members: string[] }) => (
    <span className="stk" style={{ marginLeft: 'auto' }}>
      {members.map(m => (
        <div key={m} className={`av t-${getAvColor(m)}`}>{m}</div>
      ))}
    </span>
  );

  return (
    <div className="pg w">
      <div className="gh">
        <div>
          <h1>Projects</h1>
          <p>6 active · 1 completed</p>
        </div>
        <span className="sp"></span>
        <button className="bt p"><Plus style={{width: 16}} />New project</button>
      </div>

      <div className="tbar">
        <div className="inp">
          <Search style={{width: 16}} />Search projects
        </div>
        <div className="sel">
          All statuses<ChevronDown style={{width: 14, color: 'var(--mu)'}} />
        </div>
        <div className="sel">
          Sort: Recently active<ChevronDown style={{width: 14, color: 'var(--mu)'}} />
        </div>
        <div className="seg2">
          <u className="on"><LayoutGrid style={{width: 15}} />Grid</u>
          <u><List style={{width: 15}} />List</u>
          <u><Table style={{width: 15}} />Table</u>
        </div>
      </div>

      <div className="grid">
        {INITIAL_PROJECTS.map((p) => (
          <div key={p.id} className="pc" onClick={() => openProject(p.name)}>
            <div className="ph">
              <i className={`ib t-${p.colorTag}`}>
                {getProjectIcon(p.name)}
              </i>
              <b>{p.name}</b>
              {p.favorite && <Star className="s" style={{ width: 15, color: 'var(--am)', fill: 'var(--am)' }} />}
              {p.locked && <Lock className="lk" style={{ width: 14 }} />}
              <span className="sp"></span>
              <span className="pill">
                <i className="sd" style={{background: p.status === 'prog' ? '#4f7cf0' : p.status === 'risk' ? '#e5534b' : p.status === 'done' ? '#2fb37a' : '#8a8a85'}}></i>
                {p.status === 'prog' ? 'In Progress' : p.status === 'risk' ? 'At Risk' : p.status === 'done' ? 'Completed' : 'Planning'}
              </span>
            </div>
            
            <p className="ds">{p.description || 'Description of the project goes here...'}</p>
            
            {p.locked ? (
              <div className="rs">
                <Lock style={{width: 14}} />
                Restricted — request access to see tasks
              </div>
            ) : (
              <div className="pb">
                <div>
                  <i style={{ width: `${p.pct}%`, background: p.pct === 100 ? 'var(--gr)' : '' }}></i>
                </div>
                {p.pct}%
              </div>
            )}
            
            <div className="pf">
              <span><ListTodo style={{width: 14}} />{p.locked ? '—' : `1/${Math.max(1, Math.floor(Math.random() * 10) + 1)}`}</span>
              <span><Calendar style={{width: 14}} />{p.due}</span>
              <span><Clock style={{width: 14}} />2h ago</span>
              <Stk members={p.teamMembers.slice(0, 3)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
