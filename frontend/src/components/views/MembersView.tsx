'use client';

import React from 'react';
import { 
  UserPlus, 
  Search, 
  ChevronDown, 
  MoreHorizontal,
  Target,
  Palette,
  Code,
  Megaphone,
  Crown
} from 'lucide-react';

export const MembersView = () => {
  const MEM = [
    { av: 'AM', name: 'Alex Morgan', handle: 'hello', role: 'Owner', team: 'Product', icon: 'target', proj: 4, tasks: 7, last: 'Online', status: 'a' },
    { av: 'SC', name: 'Sarah Chen', handle: 'sarah', role: 'Admin', team: 'Design', icon: 'pal', proj: 3, tasks: 5, last: 'Online', status: 'a' },
    { av: 'JC', name: 'John Carter', handle: 'john', role: 'Member', team: 'Engineering', icon: 'code', proj: 4, tasks: 8, last: '22m ago', status: 'a' },
    { av: 'EW', name: 'Emma Wilson', handle: 'emma', role: 'Member', team: 'Design', icon: 'pal', proj: 4, tasks: 8, last: '9m ago', status: 'a' },
    { av: 'PP', name: 'Priya Patel', handle: 'priya', role: 'Member', team: 'Marketing', icon: 'mega', proj: 3, tasks: 4, last: '2h ago', status: 'a' },
    { av: 'ML', name: 'Marcus Lee', handle: 'marcus', role: 'Member', team: 'Engineering', icon: 'code', proj: 3, tasks: 3, last: '4h ago', status: 'a' },
    { av: 'LF', name: 'Lena Fischer', handle: 'lena', role: 'Admin', team: 'Product', icon: 'target', proj: 5, tasks: 3, last: '1d ago', status: 'a' },
    { av: 'DA', name: 'Diego Alvarez', handle: 'diego', role: 'Guest', team: 'Marketing', icon: 'mega', proj: 1, tasks: 1, last: '—', status: 'i' }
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
      case 'DA': return 'i'; // Guest
      default: return 'i';
    }
  };

  const getTeamIcon = (icon: string) => {
    switch (icon) {
      case 'target': return <Target style={{width: 15}} />;
      case 'pal': return <Palette style={{width: 15}} />;
      case 'code': return <Code style={{width: 15}} />;
      case 'mega': return <Megaphone style={{width: 15}} />;
      default: return null;
    }
  };

  return (
    <div className="pg" style={{ padding: '34px 88px 40px', overflowY: 'auto' }}>
      <div className="gh">
        <div>
          <h1>Members</h1>
          <p style={{ color: 'var(--t2)' }}>8 people in Gr8r Studio · 1 pending</p>
        </div>
        <span className="sp"></span>
        <button className="bt p"><UserPlus style={{width: 16}} />Invite member</button>
      </div>

      <div className="ut">
        <span className="on">Members</span>
        <span>Teams</span>
        <span>Roles &amp; permissions</span>
      </div>

      <div className="tbar" style={{ margin: '20px 0 16px' }}>
        <div className="inp">
          <Search style={{width: 16}} />Search by name or email
        </div>
        <div className="seg2" style={{ margin: 0 }}>
          <u className="on">All</u>
          <u>Owner</u>
          <u>Admin</u>
          <u>Member</u>
          <u>Guest</u>
        </div>
      </div>

      <div className="card">
        <div className="mb h">
          <div>Member</div>
          <div>Role</div>
          <div>Team</div>
          <div className="ctr">Active projects</div>
          <div className="ctr">Tasks</div>
          <div>Last active</div>
          <div>Status</div>
          <div></div>
        </div>

        {MEM.map((m, i) => (
          <div key={m.av} className="mb">
            <div>
              <div className={`av t-${getAvColor(m.av)}`} style={{ width: 30, height: 30, fontSize: 11 }}>
                {m.av}
              </div>
              <div style={{ display: 'block', minWidth: 0 }}>
                <b style={{ fontWeight: 600 }}>{m.name}</b>
                {i === 0 && <span style={{ color: 'var(--mu)' }}> (you)</span>}
                <small>{m.handle}@{m.av === 'DA' ? 'freelance.io' : 'gr8rstudio.com'}</small>
              </div>
            </div>
            
            <div>
              {i === 0 ? (
                <span style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 500, paddingLeft: 10 }}>
                  <Crown style={{width: 15, color: 'var(--am)'}} />Owner
                </span>
              ) : (
                <span className="rsel">
                  {m.role}<ChevronDown style={{width: 13, color: 'var(--mu)'}} />
                </span>
              )}
            </div>
            
            <div>
              {getTeamIcon(m.icon)}
              <span style={{ fontWeight: 500 }}>{m.team}</span>
            </div>
            
            <div className="ctr">{m.proj}</div>
            <div className="ctr">{m.tasks}</div>
            <div style={{ color: m.last === 'Online' ? 'var(--gr)' : '' }}>{m.last}</div>
            
            <div>
              <span className="stp" style={{ '--c': `var(--${m.status === 'a' ? 'g' : 'a'})` } as any}>
                <i></i>{m.status === 'a' ? 'Active' : 'Invited'}
              </span>
            </div>
            
            <div style={{ color: 'var(--mu)' }}>
              <MoreHorizontal style={{width: 15}} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
