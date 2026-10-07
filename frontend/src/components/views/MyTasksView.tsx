'use client';

import React from 'react';
import { 
  List, 
  Calendar, 
  Plus, 
  Search, 
  Filter, 
  ArrowUpDown, 
  ChevronRight, 
  Clock, 
  Sun, 
  MessageSquare, 
  CornerDownRight, 
  MoreHorizontal,
  Circle,
  Clock4,
  CheckCircle2,
  ListTree
} from 'lucide-react';

export const MyTasksView = () => {
  const Dot = ({ color }: { color: string }) => (
    <i style={{width: 8, height: 8, borderRadius: 2, background: `var(--${color})`, flex: 'none'}}></i>
  );

  const getStatusIcon = (st: string) => {
    switch (st) {
      case 'todo': return <Circle style={{width: 18, height: 18, color: 'var(--mu)'}} />;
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

  const TaskRow = ({ id, t, x, pj, pc, st, sl, pr, d, dc }: any) => (
    <div className="mr">
      <div>
        <span className="c"></span>
        <code>{id}</code>
        {t}
        {x}
      </div>
      <div>
        <Dot color={pc} />
        {pj}
      </div>
      <div>
        {getStatusIcon(st)}
        {sl}
      </div>
      <div>
        {getPri(pr)}
        {pr}
      </div>
      <div style={{ color: dc }}>
        <Calendar style={{width: 15}} />
        {d}
      </div>
      <div style={{ color: 'var(--mu)' }}>
        <MoreHorizontal style={{width: 16}} />
      </div>
    </div>
  );

  const ad = (
    <div className="add">
      <Plus style={{width: 15}} />Add task
    </div>
  );

  const cm = <span className="m"><MessageSquare style={{width: 13}} />1</span>;
  const rp = <span className="m"><CornerDownRight style={{width: 13}} /></span>;

  return (
    <div className="pg" style={{ padding: '28px 32px 0' }}>
      <div className="gh">
        <div>
          <h1>My Tasks</h1>
          <p>1 due today · 1 overdue · 5 upcoming</p>
        </div>
        <span className="sp"></span>
        <div className="tabs">
          <u className="on"><List style={{width: 15}} />List</u>
          <u><Calendar style={{width: 15}} />Calendar</u>
        </div>
        <button className="bt p" style={{ marginLeft: 14 }}>
          <Plus style={{width: 16}} />New task
        </button>
      </div>

      <div className="tbar" style={{ marginTop: 44 }}>
        <div className="inp">
          <Search style={{width: 16}} />
          Search tasks
        </div>
        <span className="lnk"><Filter style={{width: 16}} />Filter</span>
        <span className="lnk">
          <ArrowUpDown style={{width: 16}} />
          Sort: <span style={{ color: 'var(--tx)' }}>Manual</span>
        </span>
      </div>

      <div className="mtb">
        <span>Task</span>
        <span>Project</span>
        <span>Status</span>
        <span>Priority</span>
        <span>Due date</span>
        <span></span>
      </div>

      <div className="gr">
        <ChevronRight style={{width: 15, transform: 'rotate(90deg)'}} />
        <Clock style={{width: 15, color: 'var(--rd)'}} />
        Overdue <small>1</small><small>+</small>
      </div>
      <TaskRow id="MKT-121" t="Budget approval" x={cm} pj="Marketing Campaign" pc="p" st="rev" sl="Review" pr="Urgent" d="Oct 4" dc="var(--rd)" />
      {ad}

      <div className="gr">
        <ChevronRight style={{width: 15, transform: 'rotate(90deg)'}} />
        <Sun style={{width: 15}} />
        Today <small>1</small><small>+</small>
      </div>
      <TaskRow id="MOB-124" t="Triage beta tester feedback" x={rp} pj="Mobile App" pc="b" st="todo" sl="To Do" pr="Medium" d="Today" dc="var(--am)" />
      {ad}

      <div className="gr">
        <ChevronRight style={{width: 15, transform: 'rotate(90deg)'}} />
        <Calendar style={{width: 15}} />
        Upcoming <small>5</small><small>+</small>
      </div>
      <TaskRow id="WEB-145" t="Weekly design sync notes" x={rp} pj="Website Redesign" pc="i" st="todo" sl="To Do" pr="Low" d="Thu" dc="var(--t2)" />
      <TaskRow 
        id="LCH-103" 
        t="Launch readiness checklist" 
        x={<><span className="m"><ListTree style={{width: 13}} />2/4</span>{cm}</>} 
        pj="Product Launch" 
        pc="a" 
        st="prog" 
        sl="In Progress" 
        pr="Urgent" 
        d="Fri" 
        dc="var(--t2)" 
      />
      <TaskRow id="WEB-118" t="Prepare design system tokens" x="" pj="Website Redesign" pc="i" st="todo" sl="To Do" pr="Medium" d="Mon" dc="var(--t2)" />
      <TaskRow id="LCH-118" t="Go / no-go meeting" x="" pj="Product Launch" pc="a" st="todo" sl="To Do" pr="High" d="Oct 17" dc="var(--t2)" />
      <TaskRow id="MKT-118" t="Launch webinar deck" x="" pj="Marketing Campaign" pc="p" st="todo" sl="To Do" pr="Medium" d="Oct 21" dc="var(--t2)" />
    </div>
  );
};
