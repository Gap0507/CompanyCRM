'use client';

import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { 
  Globe, 
  Megaphone, 
  Star, 
  Lock,
  ListTodo,
  Calendar,
  Clock,
  CheckCircle2
} from 'lucide-react';

export const FavoritesView = () => {
  const { openProject } = useNavigation();

  const getAvColor = (av: string) => {
    switch (av) {
      case 'AM': return 'i';
      case 'SC': return 'p';
      case 'JC': return 'b';
      case 'EW': return 'g';
      case 'PP': return 'a';
      case 'EV': return 'g';
      default: return 'i';
    }
  };

  const Stk = ({ members }: { members: string[] }) => (
    <span className="stk" style={{ marginLeft: 'auto' }}>
      {members.map(m => (
        <div key={m} className={`av t-${getAvColor(m)}`}>{m}</div>
      ))}
    </span>
  );

  return (
    <div className="pg">
      <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.5px' }}>Favorites</h1>
      <p style={{ color: 'var(--t3)', marginTop: 6 }}>Projects and tasks you've starred for quick access.</p>

      <h3 style={{ fontSize: 17, margin: '26px 0 14px', fontWeight: 600 }}>
        Projects <span style={{ color: 'var(--mu)', fontWeight: 400, fontSize: 15 }}>2</span>
      </h3>
      
      <div className="grid f">
        {/* Website Redesign - Locked */}
        <div className="pc" onClick={() => openProject('Website Redesign')}>
          <div className="ph">
            <i className="ib t-i"><Globe style={{width: 16}} /></i>
            <b>Website Redesign</b>
            <Star className="s" style={{ width: 15, color: 'var(--am)', fill: 'var(--am)' }} />
            <Lock className="lk" style={{ width: 14 }} />
            <span className="sp"></span>
            <span className="pill">
              <i className="sd" style={{background: '#4f7cf0'}}></i>In Progress
            </span>
          </div>
          <p className="ds">Rebuild gr8rstudio.com with a clearer information architecture, a responsive component library, and a fast…</p>
          <div className="rs">
            <Lock style={{width: 14}} />
            Restricted — request access to see tasks
          </div>
          <div className="pf">
            <span><ListTodo style={{width: 14}} />—</span>
            <span><Calendar style={{width: 14}} />Oct 30</span>
            <span><Clock style={{width: 14}} />12m ago</span>
            <Stk members={['AM', 'SC', 'JC']} />
          </div>
        </div>

        {/* Marketing Campaign */}
        <div className="pc" onClick={() => openProject('Marketing Campaign')}>
          <div className="ph">
            <i className="ib t-p"><Megaphone style={{width: 16}} /></i>
            <b>Marketing Campaign</b>
            <Star className="s" style={{ width: 15, color: 'var(--am)', fill: 'var(--am)' }} />
            <span className="sp"></span>
            <span className="pill">
              <i className="sd" style={{background: '#8a8a85'}}></i>Planning
            </span>
          </div>
          <p className="ds">Q4 awareness campaign across paid social, email, and a launch webinar targeting…</p>
          <div className="pb">
            <div><i style={{ width: '14%' }}></i></div>
            14%
          </div>
          <div className="pf">
            <span><ListTodo style={{width: 14}} />1/7</span>
            <span><Calendar style={{width: 14}} />Nov 15</span>
            <span><Clock style={{width: 14}} />2h ago</span>
            <Stk members={['AM', 'EV', 'PP']} />
          </div>
        </div>
      </div>

      <h3 style={{ fontSize: 17, margin: '34px 0 14px', fontWeight: 600 }}>
        Tasks <span style={{ color: 'var(--mu)', fontWeight: 400, fontSize: 15 }}>1</span>
      </h3>
      
      <div className="tr" style={{ border: '1px solid var(--bd)', borderRadius: 10, background: 'var(--card)' }}>
        <span className="c"></span>
        <CheckCircle2 style={{ width: 18, height: 18, color: 'var(--v)' }} />
        <span className="t">Create homepage wireframes</span>
        <span className="pj" style={{ width: 'auto' }}>
          <i style={{ width: 8, height: 8, borderRadius: 2, flex: 'none', background: 'var(--i)' }}></i>
          Website Redesign
        </span>
        <span className="bars h"><i></i><i></i><i></i></span>
        <span className="d" style={{ color: 'var(--am)', width: 90 }}>Tomorrow</span>
        <div className="av t-p">SC</div>
      </div>
    </div>
  );
};
