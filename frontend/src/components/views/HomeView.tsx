'use client';

import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { INITIAL_PROJECTS, INITIAL_MY_TASKS } from '../../data/mockData';
import { 
  Folder, 
  CheckSquare, 
  Clock, 
  UserPlus, 
  Plus, 
  ExternalLink, 
  Globe, 
  Calendar as CalendarIcon,
  Minus
} from 'lucide-react';

export const HomeView = () => {
  const { openProject, setIsNewTaskOpen } = useNavigation();

  const deadlines = [
    {
      group: 'Today',
      count: 2,
      items: [
        { title: 'Finalize navigation', tag: 'i', pri: 'm', user: 'JC' },
        { title: 'Triage beta tester feedback', tag: 'i', pri: 'm', user: 'AM' },
      ],
    },
    {
      group: 'Tomorrow',
      count: 3,
      items: [
        { title: 'Crash on Android 12 when rotating', tag: 'i', pri: '!', user: 'JC' },
        { title: 'Create homepage wireframes', tag: 'i', pri: 'h', user: 'SC' },
        { title: 'Press release draft', tag: 'a', pri: 'm', user: 'PP' },
      ],
    },
    {
      group: 'This week',
      count: 14,
      items: [
        { title: 'Offline mode sync', tag: 'i', pri: '!', user: 'JC' },
        { title: 'Launch readiness checklist', tag: 'a', pri: '!', user: 'AM' },
        { title: 'Onboarding flow prototype', tag: 'i', pri: 'h', user: 'EW' },
        { title: 'Push notification service', tag: 'i', pri: 'h', user: 'ML' },
      ],
    },
  ];

  return (
    <div className="pg">
      <div className="gh">
        <div>
          <h1>Good evening, Alex</h1>
          <p>Tuesday, October 6 · Here's what's happening across your workspace.</p>
        </div>
        <span className="sp"></span>
        <button className="bt"><UserPlus style={{width: 16}} />Invite member</button>
        <button className="bt"><Folder style={{width: 16}} />New project</button>
        <button className="bt p" onClick={() => setIsNewTaskOpen(true)}><Plus style={{width: 16}} />New task</button>
      </div>

      <div className="stats">
        <div>
          <span><Folder style={{width: 16}} />Active projects</span>
          <b>5</b>
          <small>1 at risk</small>
        </div>
        <div>
          <span><Minus style={{width: 16}} />Open tasks</span>
          <b>39</b>
          <small>7 assigned to you</small>
        </div>
        <div>
          <span><CheckSquare style={{width: 16}} />Completed</span>
          <b>9</b>
          <small style={{color: 'var(--gr)'}}>this week</small>
        </div>
        <div>
          <span><Clock style={{width: 16}} />Overdue</span>
          <b style={{color: 'var(--rd)'}}>2</b>
          <small style={{color: 'var(--rd)'}}>need attention</small>
        </div>
      </div>

      <div className="cols">
        <div>
          <div className="card">
            <div className="ch">
              My tasks
              <span className="sp"></span>
              <div className="tabs">
                <u className="on">Upcoming 6</u>
                <u>Overdue 1</u>
                <u>Completed 1</u>
              </div>
              <a style={{marginLeft: 14}}><ExternalLink style={{width: 15}} /></a>
            </div>
            
            {INITIAL_MY_TASKS.slice(0, 6).map((task, i) => (
              <div className="tr" key={task.id}>
                <span className="c"></span>
                <span className={`c ${i === 0 ? 'h' : ''}`}></span>
                <span className="t">{task.title}</span>
                <span className="pj">
                  <i style={{ width: 8, height: 8, borderRadius: 2, flex: 'none', background: 'var(--i)' }}></i>
                  {task.project}
                  {i === 3 ? (
                    <span className="ex" style={{marginLeft: 6}}>!</span>
                  ) : (
                    <span className="bars m" style={{ marginLeft: 6 }}><i></i><i></i><i></i></span>
                  )}
                </span>
                <span className={`d ${task.dueDate === 'Today' ? 't0' : ''}`}>{task.dueDate}</span>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="ch">
              Project progress
              <span className="sp"></span>
              <a>All projects</a>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Status</th>
                  <th>Progress</th>
                  <th>Due</th>
                  <th>Team</th>
                </tr>
              </thead>
              <tbody>
                {INITIAL_PROJECTS.slice(0, 4).map(p => (
                  <tr key={p.id} onClick={() => openProject(p.name)} style={{cursor: 'pointer'}}>
                    <td>
                      <div className="pn">
                        <i className={`ib t-${p.colorTag}`}><Globe style={{width: 16}} /></i>
                        {p.name}
                      </div>
                    </td>
                    <td>
                      <span className="pill">
                        <i className="sd" style={{background: p.status === 'prog' ? '#4f7cf0' : p.status === 'risk' ? '#e5534b' : '#8a8a85'}}></i>
                        {p.status === 'prog' ? 'In Progress' : p.status === 'risk' ? 'At Risk' : 'Planning'}
                      </span>
                    </td>
                    <td>
                      <div className="pb">
                        <div style={{maxWidth: 146}}>
                          <i style={{width: `${p.pct}%`, background: p.pct === 100 ? 'var(--gr)' : ''}}></i>
                        </div>
                        {p.pct}%
                      </div>
                    </td>
                    <td>{p.due}</td>
                    <td>
                      <span className="stk">
                        {p.teamMembers.slice(0, 4).map((m, idx) => (
                          <div key={idx} className="av t-i">{m}</div>
                        ))}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="ch">
            Upcoming deadlines
            <span className="sp"></span>
            <a><CalendarIcon style={{width: 15}} />Calendar</a>
          </div>
          <div className="dl">
            {deadlines.map((g, i) => (
              <React.Fragment key={i}>
                <h4>{g.group}<span>{g.count}</span></h4>
                {g.items.map((r, idx) => (
                  <div className="dr" key={idx}>
                    <i style={{background: `var(--${r.tag})`}}></i>
                    <span className="x">{r.title}</span>
                    {r.pri === '!' ? <span className="ex">!</span> : <span className={`bars ${r.pri}`}><i></i><i></i><i></i></span>}
                    <div className="av t-i">{r.user}</div>
                  </div>
                ))}
              </React.Fragment>
            ))}
            <div style={{color: 'var(--mu)', fontSize: 13, padding: '8px 0 0 20px'}}>+10 more items</div>
          </div>
        </div>

      </div>
    </div>
  );
};
