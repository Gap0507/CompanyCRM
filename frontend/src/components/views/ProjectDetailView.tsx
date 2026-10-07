'use client';

import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { 
  Globe, 
  Star, 
  ChevronDown, 
  UserPlus, 
  Share2, 
  Settings, 
  MoreHorizontal, 
  Plus,
  Search,
  Filter,
  ArrowUpDown,
  LayoutGrid,
  Kanban,
  List,
  Table,
  Calendar as CalIcon,
  GitCommit,
  Paperclip,
  Activity,
  Circle,
  Clock4,
  CheckCircle2,
  Calendar,
  MessageSquare,
  ListTree
} from 'lucide-react';

export const ProjectDetailView = () => {
  const { selectedProject } = useNavigation();
  const [activeTab, setActiveTab] = useState('Board');

  // Hardcode for Website Redesign if no project matches
  const pName = selectedProject || 'Website Redesign';
  const pIcon = <Globe style={{width: 22, height: 22}} />;
  
  const TABS = [
    { n: 'Overview', i: <LayoutGrid style={{width: 16}} /> },
    { n: 'Board', i: <Kanban style={{width: 16}} /> },
    { n: 'List', i: <List style={{width: 16}} /> },
    { n: 'Table', i: <Table style={{width: 16}} /> },
    { n: 'Calendar', i: <CalIcon style={{width: 16}} /> },
    { n: 'Timeline', i: <GitCommit style={{width: 16}} /> },
    { n: 'Files', i: <Paperclip style={{width: 16}} /> },
    { n: 'Activity', i: <Activity style={{width: 16}} /> },
    { n: 'High priority', i: <Filter style={{width: 16}} /> }
  ];

  const WT = [
    { 
      id: 'back', 
      name: 'Backlog', 
      tasks: [
        { id: 'WEB-130', title: 'Write homepage copy', av: 'PP', pri: 'Low', date: 'Oct 24', dc: '', lbls: ['Content'] },
        { id: 'WEB-133', title: 'Set up analytics events', av: 'ML', pri: 'Medium', date: 'Oct 26', dc: '', lbls: ['Backend', 'Growth'] },
        { id: 'WEB-136', title: 'Accessibility audit of templates', av: 'LF', pri: 'High', date: 'Oct 28', dc: '', lbls: ['QA'] },
        { id: 'WEB-148', title: 'Migrate blog to new CMS', av: 'JC', pri: 'Medium', date: 'Nov 3', dc: '', lbls: ['Backend'] }
      ]
    },
    { 
      id: 'todo', 
      name: 'To Do', 
      tasks: [
        { id: 'WEB-118', title: 'Prepare design system tokens', av: 'AM', pri: 'Medium', date: 'Mon', dc: '', lbls: ['Design'] },
        { id: 'WEB-121', title: 'Review responsive layouts', av: 'EW', pri: 'Medium', date: 'Oct 14', dc: '', lbls: ['QA', 'Design'] },
        { id: 'WEB-124', title: 'Prepare developer handoff', av: 'SC', pri: 'High', date: 'Oct 20', dc: '', lbls: ['Frontend'] },
        { id: 'WEB-139', title: 'Build hero component', av: 'JC', pri: 'Medium', date: 'Oct 16', dc: '', lbls: ['Frontend'] },
        { id: 'WEB-145', title: 'Weekly design sync notes', av: 'AM', pri: 'Low', date: 'Tomorrow', dc: 'a', lbls: ['Content'] }
      ]
    },
    { 
      id: 'prog', 
      name: 'In Progress', 
      tasks: [
        { id: 'WEB-112', title: 'Finalize navigation', av: 'JC', pri: 'Medium', date: 'Yesterday', dc: 'r', lbls: ['Design', 'Frontend'], subs: [1, 3], msgs: 2 },
        { id: 'WEB-115', title: 'Design responsive navigation', av: 'EW', pri: 'Low', date: 'Fri', dc: '', lbls: ['Design'], subs: [1, 2] },
        { id: 'WEB-127', title: 'Design mobile onboarding', av: 'EW', pri: 'Urgent', date: 'Oct 5', dc: 'r', lbls: ['Design'], subs: [1, 3], msgs: 1 }
      ]
    },
    { 
      id: 'rev', 
      name: 'Review', 
      tasks: [
        { id: 'WEB-109', title: 'Create homepage wireframes', av: 'SC', pri: 'Medium', date: 'Today', dc: 'a', lbls: ['Design'], subs: [3, 4], msgs: 3, files: 2 },
        { id: 'WEB-142', title: 'Image optimization pipeline', av: 'ML', pri: 'Low', date: 'Tomorrow', dc: 'a', lbls: ['Backend'] }
      ]
    },
    { 
      id: 'done', 
      name: 'Done', 
      tasks: [
        { id: 'WEB-103', title: 'Audit current site content', av: 'JC', pri: 'Medium', date: 'Sep 20', dc: '', lbls: ['Research'] },
        { id: 'WEB-106', title: 'Summarize user interview findings', av: 'PP', pri: 'Medium', date: 'Sep 24', dc: '', lbls: ['Research'] },
        { id: 'WEB-151', title: 'Footer and legal pages', av: 'PP', pri: 'Low', date: 'Oct 1', dc: '', lbls: ['Frontend'] },
        { id: 'WEB-154', title: 'Fix broken anchor links on pricing', av: 'JC', pri: 'Low', date: 'Oct 3', dc: '', lbls: ['Bug'] }
      ]
    }
  ];

  const LC: any = { Content: 'p', Backend: 'g', Growth: 'a', QA: 'g', Design: 'v', Frontend: 'b', Research: 'a', Bug: 'rd' };
  
  const getLabel = (n: string) => (
    <span key={n} className="lbl">
      <i style={{background: `var(--${LC[n]})`}}></i>
      {n}
    </span>
  );

  const getAvColor = (av: string) => {
    switch (av) {
      case 'AM': return 'i';
      case 'SC': return 'p';
      case 'JC': return 'b';
      case 'EW': return 'g';
      case 'PP': return 'a';
      case 'ML': return 'v';
      case 'LF': return 'g';
      default: return 'i';
    }
  };

  const getStatusIcon = (st: string) => {
    switch (st) {
      case 'todo': return <Circle style={{width: 18, height: 18, color: 'var(--mu)'}} />;
      case 'back': return <Circle style={{width: 18, height: 18, color: 'var(--mu)', strokeDasharray: '2.5 3'}} />;
      case 'prog': return <Clock4 style={{width: 18, height: 18, color: 'var(--am)'}} />;
      case 'rev': return <CheckCircle2 style={{width: 18, height: 18, color: 'var(--v)'}} />;
      case 'done': return <CheckCircle2 style={{width: 18, height: 18, color: 'var(--gr)'}} />;
      default: return <Circle style={{width: 18, height: 18, color: 'var(--mu)'}} />;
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
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }}>
      {/* Header */}
      <div style={{ padding: '22px 24px 0', display: 'flex', alignItems: 'center', gap: 14 }}>
        <i className="ib t-i" style={{ width: 44, height: 44, borderRadius: 12 }}>
          {pIcon}
        </i>
        <h1 style={{ fontSize: 24, fontWeight: 600, marginLeft: 6 }}>{pName}</h1>
        <Star style={{ color: 'var(--am)', fill: 'var(--am)', width: 18 }} />
        
        <span className="pill" style={{ padding: '6px 10px' }}>
          <i className="sd" style={{background: '#4f7cf0'}}></i>In Progress
          <ChevronDown style={{width: 12, color: 'var(--mu)'}} />
        </span>
        
        <span className="sp"></span>
        
        <span className="stk">
          {['AM', 'SC', 'JC', 'EW', 'PP'].map(m => (
            <div key={m} className={`av t-${getAvColor(m)}`}>{m}</div>
          ))}
          <div className="av t-i">+2</div>
        </span>
        
        <span style={{ color: 'var(--t3)', display: 'flex' }}>
          <UserPlus style={{width: 18}} />
        </span>
        <button className="bt"><Share2 style={{width: 16}} />Share</button>
        <span style={{ color: 'var(--t3)', display: 'flex', gap: 14 }}>
          <Settings style={{width: 18}} />
          <MoreHorizontal style={{width: 18}} />
        </span>
      </div>

      {/* Tabs */}
      <div className="ptabs">
        {TABS.map(t => (
          <span 
            key={t.n} 
            className={activeTab === t.n ? 'on' : ''} 
            onClick={() => setActiveTab(t.n)}
          >
            {t.i}{t.n}
          </span>
        ))}
        <span style={{ marginLeft: -6 }}><Plus style={{width: 16}} /></span>
      </div>

      {/* Toolbar */}
      <div className="ptb">
        <div className="inp"><Search style={{width: 16}} />Search tasks</div>
        <span className="lnk"><Filter style={{width: 16}} />Filter</span>
        <span className="lnk"><ArrowUpDown style={{width: 16}} />Sort: <span style={{color: 'var(--tx)'}}>Manual</span></span>
        <span className="sp"></span>
        <button className="bt p"><Plus style={{width: 16}} />New task</button>
      </div>

      {/* Board Body */}
      {activeTab === 'Board' ? (
        <div className="bd2">
          {WT.map(g => (
            <div key={g.id} className="col">
              <div className="coh">
                {getStatusIcon(g.id)}
                {g.name} 
                <small>{g.tasks.length}</small>
                <span className="sp"></span>
                <Plus style={{width: 16, color: 'var(--mu)'}} />
                <MoreHorizontal style={{width: 16, color: 'var(--mu)'}} />
              </div>
              
              {g.tasks.map((r: any) => {
                const isDone = g.id === 'done';
                return (
                  <div key={r.id} className="kc">
                    <div>{r.lbls.map(getLabel)}</div>
                    
                    <div className={`kt ${isDone ? 'dn3' : ''}`}>
                      {isDone && <CheckCircle2 style={{width: 16, height: 16, marginRight: 6}} />}
                      {r.title}
                    </div>
                    
                    {r.subs && (
                      <div className="sb2">
                        <span className="m"><ListTree style={{width: 14}} />{r.subs[0]}/{r.subs[1]}</span>
                        <div className="pbar">
                          <i style={{ width: `${(r.subs[0]/r.subs[1]) * 100}%` }}></i>
                        </div>
                      </div>
                    )}
                    
                    <div className="km">
                      <code>{r.id}</code>
                      
                      {!isDone && (
                        <>
                          {getPri(r.pri)}
                          <span style={{ color: getDcColor(r.dc), display: 'flex', gap: 6, alignItems: 'center' }}>
                            <Calendar style={{width: 14}} />
                            {r.date}
                          </span>
                        </>
                      )}
                      
                      {r.msgs && <span className="m"><MessageSquare style={{width: 14}} />{r.msgs}</span>}
                      {r.files && <span className="m"><Paperclip style={{width: 14}} />{r.files}</span>}
                      
                      <span style={{ marginLeft: 'auto' }}>
                        <div className={`av t-${getAvColor(r.av)}`} style={{width: 24, height: 24, fontSize: 8}}>{r.av}</div>
                      </span>
                    </div>
                  </div>
                );
              })}
              
              {g.id !== 'done' && (
                <div className="add" style={{ border: 0, paddingLeft: 12 }}>
                  <Plus style={{width: 15}} />Add task
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="pg" style={{ color: 'var(--mu)' }}>
          {activeTab} view isn't built yet.
        </div>
      )}
    </div>
  );
};
