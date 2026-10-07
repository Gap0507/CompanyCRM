'use client';

import React, { useState } from 'react';
import { 
  CheckCheck, 
  Clock, 
  Mail, 
  MailOpen,
  ArrowLeft,
  ExternalLink,
  Check,
  Calendar,
  RefreshCw,
  MessageSquare,
  AtSign
} from 'lucide-react';

export const InboxView = () => {
  const [selectedItem, setSelectedItem] = useState(0);

  const M = [
    { av: 'clock', name: 'Campaign brief', action: 'is due today', desc: 'Triage beta tester feedback', proj: 'Marketing Campaign', pc: 'p', time: '1h ago', icon: 'sync', un: false },
    { av: 'SC', name: 'Sarah Chen', action: 'moved to Review <b>Create homepage wireframes</b>', desc: 'To Do → Review', proj: 'Website Redesign', pc: 'i', time: '2h ago', icon: 'sync', un: false },
    { av: 'EW', name: 'Emma Wilson', action: 'commented on <b>Design mobile onboarding</b>', desc: 'Permission prompts need legal review — drafting …', proj: 'Website Redesign', pc: 'i', time: '2h ago', icon: 'msg', un: false },
    { av: 'JC', name: 'John Carter', action: 'completed <b>Fix broken anchor links on pricing</b>', desc: 'Fix broken anchor links on pricing', proj: 'Website Redesign', pc: 'i', time: '2h ago', icon: 'sync', un: false },
    { av: 'LF', name: 'Lena Fischer', action: 'mentioned you in <b>Launch readiness checklist</b>', desc: 'Support training moved to Monday. <span style="background:color-mix(in srgb,var(--i) 20%,transparent);color:var(--i);padding:0 4px">@Alex Morg…</span>', proj: 'Product Launch', pc: 'a', time: '4h ago', icon: 'at', un: true },
    { av: 'SC', name: 'Sarah Chen', action: 'mentioned you in <b>Create homepage wireframes</b>', desc: 'Updated in v3 — <span style="background:color-mix(in srgb,var(--i) 20%,transparent);color:var(--i);padding:0 4px">@Alex Morgan</span> can you review', proj: 'Website Redesign', pc: 'i', time: '5h ago', icon: 'at', un: true }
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

  const getSmallIcon = (icon: string) => {
    switch (icon) {
      case 'sync': return <RefreshCw style={{width: 14}} />;
      case 'msg': return <MessageSquare style={{width: 14}} />;
      case 'at': return <AtSign style={{width: 14}} />;
      default: return null;
    }
  };

  return (
    <>
      <div className="il">
        <h2>
          Inbox
          <span className="sp"></span>
          <span className="tg"></span>
          <small>Unread</small>
          <CheckCheck style={{width: 16, color: 'var(--t3)'}} />
        </h2>
        <div className="tt">
          <span className="on">All <sup>4</sup></span>
          <span>Mentions <sup>2</sup></span>
          <span>Assignments <sup>1</sup></span>
          <span>Comments</span>
          <span>Updates</span>
        </div>
        
        {M.map((m, i) => (
          <div 
            key={i} 
            className={`mi ${selectedItem === i ? 'on' : ''} ${m.un ? 'un' : ''}`}
            onClick={() => setSelectedItem(i)}
          >
            {m.av === 'clock' ? (
              <div className="av t-a"><Clock style={{width: 12}} /></div>
            ) : (
              <div className={`av t-${getAvColor(m.av)}`}>{m.av}</div>
            )}
            
            <div className="bd">
              <div style={{display: 'flex'}}>
                <span style={{flex: 1}}>
                  <b>{m.name}</b> <span dangerouslySetInnerHTML={{__html: m.action}}></span>
                </span>
                <span className="ml">
                  {m.un ? <MailOpen style={{width: 16}} /> : <Mail style={{width: 16}} />}
                </span>
              </div>
              <p dangerouslySetInnerHTML={{__html: m.desc}}></p>
              <small>
                {getSmallIcon(m.icon)}
                <i style={{background: `var(--${m.pc})`}}></i>
                {m.proj} · {m.time}
              </small>
            </div>
          </div>
        ))}
      </div>

      <div className="ip">
        <div className="ih">
          <ArrowLeft style={{width: 18, cursor: 'pointer'}} />
          <i className="dt"></i>
          Marketing Campaign <code>MKT-103</code>
          <span className="sp"></span>
          <button className="bt">
            <ExternalLink style={{width: 15}} />
            Open task
          </button>
        </div>
        
        <div className="id">
          <h1>Campaign brief</h1>
          <div className="mt">
            <span><i className="ck"><Check style={{width: 11, strokeWidth: 3, color: '#fff'}} /></i>Done</span>
            <span>
              <div className={`av t-${getAvColor('PP')}`} style={{width: 22, height: 22, fontSize: 8}}>PP</div>
              Priya Patel
            </span>
            <span>
              <span className="bars m"><i></i><i></i><i></i></span>
              Medium
            </span>
            <span>
              <Calendar style={{width: 15}} />
              Sep 30
            </span>
          </div>
          
          <div className="lb">CONVERSATION</div>
          <div>Triage beta tester feedback</div>
          <div className="rp">
            Reply… use @ to mention
            <small>Ctrl+Enter to send</small>
            <button className="bt">Reply</button>
          </div>
        </div>
      </div>
    </>
  );
};
