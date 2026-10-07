'use client';

import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { 
  Palette, 
  Code, 
  Megaphone, 
  Target,
  PenLine,
  UserPlus,
  Globe,
  Rocket,
  Smartphone,
  Box,
  Component,
  Circle,
  Clock4,
  CheckCircle2
} from 'lucide-react';

export const TeamView = () => {
  const { selectedTeam } = useNavigation();

  const TMD: any = {
    Design: {
      ic: 'pal', c: 'v', d: 'Product design, brand, and research',
      pr: [
        { name: 'Website Redesign', icon: 'globe', c: 'i', status: 'prog', pct: 22 },
        { name: 'Design System', icon: 'ds', c: 'v', status: 'prog', pct: 17 }
      ],
      mem: [
        { av: 'SC', name: 'Sarah Chen', role: 'Design Lead', type: 'Admin' },
        { av: 'EW', name: 'Emma Wilson', role: 'Product Designer', type: 'Member' }
      ],
      n: 13,
      t: [
        { st: 'prog', title: 'Design mobile onboarding', pj: 'Website Redesign', pc: 'i', pri: 'Urgent', d: 'Oct 5', dc: 'r', av: 'EW' },
        { st: 'rev', title: 'Create homepage wireframes', pj: 'Website Redesign', pc: 'i', pri: 'Medium', d: 'Today', dc: 'a', av: 'SC' },
        { st: 'rev', title: 'Dark mode palette', pj: 'Design System', pc: 'v', pri: 'Medium', d: 'Tomorrow', dc: 'a', av: 'SC' },
        { st: 'prog', title: 'Design responsive navigation', pj: 'Website Redesign', pc: 'i', pri: 'Low', d: 'Fri', dc: '', av: 'EW' },
        { st: 'prog', title: 'Onboarding flow prototype', pj: 'Mobile App', pc: 'b', pri: 'Medium', d: 'Sat', dc: '', av: 'EW' },
        { st: 'prog', title: 'Button component audit', pj: 'Design System', pc: 'v', pri: 'Low', d: 'Sun', dc: '', av: 'SC' },
        { st: 'todo', title: 'Pricing page update', pj: 'Product Launch', pc: 'a', pri: 'Medium', d: 'Mon', dc: '', av: 'SC' },
        { st: 'todo', title: 'Paid social creatives', pj: 'Marketing Campaign', pc: 'p', pri: 'Medium', d: 'Tue', dc: '', av: 'EW' }
      ]
    },
    Engineering: {
      ic: 'code', c: 'b', d: 'Web, mobile, and platform engineering',
      pr: [
        { name: 'Mobile App', icon: 'phone', c: 'b', status: 'prog', pct: 11 },
        { name: 'Customer Portal', icon: 'box', c: 'g', status: 'hold', pct: 0 }
      ],
      mem: [
        { av: 'JC', name: 'John Carter', role: 'Frontend Engineer', type: 'Member' },
        { av: 'ML', name: 'Marcus Lee', role: 'Backend Engineer', type: 'Member' }
      ],
      n: 11,
      t: [
        { st: 'prog', title: 'Finalize navigation', pj: 'Website Redesign', pc: 'i', pri: 'Medium', d: 'Yesterday', dc: 'r', av: 'JC' },
        { st: 'todo', title: 'Crash on Android 12 when rotating', pj: 'Mobile App', pc: 'b', pri: 'Urgent', d: 'Today', dc: 'a', av: 'JC' },
        { st: 'rev', title: 'Image optimization pipeline', pj: 'Website Redesign', pc: 'i', pri: 'Low', d: 'Tomorrow', dc: 'a', av: 'ML' },
        { st: 'rev', title: 'Biometric sign-in', pj: 'Mobile App', pc: 'b', pri: 'Medium', d: 'Tomorrow', dc: 'a', av: 'JC' },
        { st: 'todo', title: 'Offline mode sync', pj: 'Mobile App', pc: 'b', pri: 'Urgent', d: 'Sun', dc: '', av: 'JC' },
        { st: 'prog', title: 'Push notification service', pj: 'Mobile App', pc: 'b', pri: 'Medium', d: 'Mon', dc: '', av: 'ML' },
        { st: 'todo', title: 'Build hero component', pj: 'Website Redesign', pc: 'i', pri: 'Low', d: 'Oct 16', dc: '', av: 'JC' },
        { st: 'back', title: 'Release notes', pj: 'Product Launch', pc: 'a', pri: 'Low', d: 'Oct 17', dc: '', av: 'JC' }
      ]
    },
    Marketing: {
      ic: 'mega', c: 'p', d: 'Campaigns, content, and growth',
      pr: [
        { name: 'Marketing Campaign', icon: 'mega', c: 'p', status: 'plan', pct: 14 },
        { name: 'Marketing Website', icon: 'grid', c: 'g', status: 'done', pct: 100 }
      ],
      mem: [
        { av: 'PP', name: 'Priya Patel', role: 'Marketing Lead', type: 'Member' },
        { av: 'DA', name: 'Diego Alvarez', role: 'Contractor', type: 'Guest' }
      ],
      n: 6,
      t: [
        { st: 'todo', title: 'Launch webinar deck', pj: 'Marketing Campaign', pc: 'p', pri: 'Medium', d: 'Oct 21', dc: '', av: 'PP' },
        { st: 'todo', title: 'Paid social creatives', pj: 'Marketing Campaign', pc: 'p', pri: 'Medium', d: 'Tue', dc: '', av: 'EW' },
        { st: 'prog', title: 'Press release draft', pj: 'Product Launch', pc: 'a', pri: 'Medium', d: 'Tomorrow', dc: 'a', av: 'PP' },
        { st: 'back', title: 'Influencer outreach list', pj: 'Marketing Campaign', pc: 'p', pri: 'Low', d: '', dc: '', av: 'LF' }
      ]
    },
    Product: {
      ic: 'target', c: 'a', d: 'Roadmap, launches, and customer insight',
      pr: [
        { name: 'Product Launch', icon: 'rocket', c: 'a', status: 'risk', pct: 0 }
      ],
      mem: [
        { av: 'AM', name: 'Alex Morgan', role: 'Head of Product', type: 'Owner' },
        { av: 'LF', name: 'Lena Fischer', role: 'Product Manager', type: 'Admin' }
      ],
      n: 7,
      t: [
        { st: 'prog', title: 'Launch readiness checklist', pj: 'Product Launch', pc: 'a', pri: 'Urgent', d: 'Fri', dc: '', av: 'AM' },
        { st: 'todo', title: 'Go / no-go meeting', pj: 'Product Launch', pc: 'a', pri: 'High', d: 'Oct 17', dc: '', av: 'AM' },
        { st: 'todo', title: 'Triage beta tester feedback', pj: 'Mobile App', pc: 'b', pri: 'Medium', d: 'Today', dc: 'a', av: 'AM' }
      ]
    }
  };

  const t = TMD[selectedTeam] || TMD.Design;
  
  const getTeamIcon = (ic: string) => {
    switch (ic) {
      case 'pal': return <Palette style={{width: 22, height: 22}} />;
      case 'code': return <Code style={{width: 22, height: 22}} />;
      case 'mega': return <Megaphone style={{width: 22, height: 22}} />;
      case 'target': return <Target style={{width: 22, height: 22}} />;
      default: return <Palette style={{width: 22, height: 22}} />;
    }
  };

  const getProjIcon = (ic: string) => {
    switch (ic) {
      case 'globe': return <Globe style={{width: 15}} />;
      case 'rocket': return <Rocket style={{width: 15}} />;
      case 'phone': return <Smartphone style={{width: 15}} />;
      case 'mega': return <Megaphone style={{width: 15}} />;
      case 'ds': return <Component style={{width: 15}} />;
      case 'box': return <Box style={{width: 15}} />;
      default: return <Globe style={{width: 15}} />;
    }
  };

  const getAvColor = (av: string) => {
    switch (av) {
      case 'AM': return 'i';
      case 'SC': return 'p';
      case 'JC': return 'b';
      case 'EW': return 'g';
      case 'PP': return 'a';
      case 'ML': return 'v';
      case 'LF': return 'g';
      case 'DA': return 'i';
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

  const getPri = (pr: string) => {
    if (pr === 'Urgent') return <span className="ex">!</span>;
    let cls = 'm';
    if (pr === 'High') cls = 'h';
    if (pr === 'Low') cls = 'l';
    return <span className={`bars ${cls}`}><i></i><i></i><i></i></span>;
  };

  const getDcColor = (c: string) => c === 'r' ? 'var(--rd)' : c === 'a' ? 'var(--am)' : 'var(--t2)';

  return (
    <div className="pg" style={{ padding: '34px 112px 40px', overflowY: 'auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <i className={`ib t-${t.c}`} style={{ width: 44, height: 44, borderRadius: 12 }}>
          {getTeamIcon(t.ic)}
        </i>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-.5px', lineHeight: 1.1 }}>{selectedTeam}</h1>
          <p style={{ color: 'var(--t3)', marginTop: 4 }}>{t.d}</p>
        </div>
        <span className="sp"></span>
        <button className="bt"><PenLine style={{width: 16}} />Edit team</button>
        <button className="bt"><UserPlus style={{width: 16}} />Invite to workspace</button>
      </div>

      <div className="cols" style={{ marginTop: 34 }}>
        <div>
          <div className="card">
            <div className="ch">
              Projects <small style={{ marginLeft: 8 }}>{t.pr.length}</small>
            </div>
            {t.pr.map((p: any) => (
              <div key={p.name} className="tr" style={{ height: 47, gap: 14 }}>
                <i className={`ib t-${p.c}`}>{getProjIcon(p.icon)}</i>
                <span className="t" style={{ fontWeight: 500 }}>{p.name}</span>
                <span className="pill">
                  <i className="sd" style={{background: p.status === 'prog' ? '#4f7cf0' : p.status === 'risk' ? '#e5534b' : p.status === 'done' ? '#2fb37a' : '#8a8a85'}}></i>
                  {p.status === 'prog' ? 'In Progress' : p.status === 'risk' ? 'At Risk' : p.status === 'done' ? 'Completed' : 'Planning'}
                </span>
                <div className="pbar" style={{ width: 150 }}>
                  <i style={{ width: `${p.pct}%`, background: p.pct === 100 ? 'var(--gr)' : '' }}></i>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="ch">
              Open tasks <small style={{ marginLeft: 8 }}>{t.n}</small>
            </div>
            {t.t.map((r: any, idx: number) => (
              <div key={idx} className="tr">
                <span className="c"></span>
                {getStatusIcon(r.st)}
                <span className="t">{r.title}</span>
                <span className="pj" style={{ width: 'auto' }}>
                  <i style={{ width: 8, height: 8, borderRadius: 2, background: `var(--${r.pc})`, flex: 'none' }}></i>
                  {r.pj}
                </span>
                <span style={{ width: 26, display: 'flex', justifyContent: 'center' }}>
                  {getPri(r.pri)}
                </span>
                <span className="d" style={{ width: 76, color: getDcColor(r.dc) }}>{r.d}</span>
                <div className={`av t-${getAvColor(r.av)}`}>{r.av}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="ch">
            Members <small style={{ marginLeft: 8 }}>{t.mem.length}</small>
          </div>
          {t.mem.map((m: any) => (
            <div key={m.av} className="tr" style={{ height: 60, gap: 14 }}>
              <div className={`av t-${getAvColor(m.av)}`} style={{ width: 36, height: 36, fontSize: 11 }}>{m.av}</div>
              <div style={{ flex: 1 }}>
                <b style={{ fontWeight: 600, fontSize: 15 }}>{m.name}</b>
                <div style={{ color: 'var(--mu)' }}>{m.role}</div>
              </div>
              <span className="pill" style={{ border: 0 }}>{m.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
