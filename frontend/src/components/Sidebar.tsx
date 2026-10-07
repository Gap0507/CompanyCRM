'use client';

import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { INITIAL_PROJECTS } from '../data/mockData';
import { 
  Home, 
  Inbox, 
  CheckSquare, 
  Star, 
  Search, 
  Bell, 
  LayoutGrid, 
  Folder, 
  List, 
  Calendar, 
  GitCommit, 
  Users, 
  Activity, 
  Archive, 
  Palette, 
  Code, 
  Megaphone, 
  Target, 
  HelpCircle, 
  Settings, 
  ChevronDown, 
  PanelLeft,
  Lock,
  Plus,
  ArrowUpDown
} from 'lucide-react';

export const Sidebar = () => {
  const { 
    activeView, 
    setActiveView, 
    selectedProject, 
    projectTab, 
    isProjectOpen, 
    selectedTeam, 
    openProject, 
    openTeam,
    setIsSearchOpen,
    setIsNewTaskOpen
  } = useNavigation();

  // Project map indices: 0,2,3,1,4,5
  const sbIndices = [0, 2, 3, 1, 4, 5];
  const sbiClasses = ['t-i', 't-b', 't-p', 't-a', 't-v', 't-g'];
  const projectColors = ['#7b82ff', '#7b82ff', '#999', '#e8704a', '#7b82ff', '#e8a33d'];

  const workspaceNavItems = [
    { label: 'Overview', icon: LayoutGrid, view: 'Overview' },
    { label: 'Projects', icon: Folder, view: 'Projects' },
    { label: 'Tasks', icon: List, view: 'Tasks' },
    { label: 'Calendar', icon: Calendar, view: 'Calendar' },
    { label: 'Timeline', icon: GitCommit, view: 'Timeline' },
    { label: 'Members', icon: Users, view: 'Members' },
    { label: 'Activity', icon: Activity, view: 'Activity' },
  ] as const;

  const teamNavItems = [
    { name: 'Design', icon: Palette },
    { name: 'Engineering', icon: Code },
    { name: 'Marketing', icon: Megaphone },
    { name: 'Product', icon: Target },
  ] as const;

  const subItems = [
    { name: 'Board', icon: LayoutGrid },
    { name: 'List', icon: List },
    { name: 'Timeline', icon: GitCommit },
    { name: 'Files', icon: Folder },
  ] as const;

  return (
    <aside>
      <div className="ws">
        <div className="lg">g</div>Gr8r Studio
        <ArrowUpDown style={{width: 14}} />
        <span className="sp"></span>
        <PanelLeft style={{width: 18}} />
      </div>
      
      <div className="nav">
        <div className={`it ${activeView === 'Home' ? 'on' : ''}`} onClick={() => setActiveView('Home')}>
          <Home style={{width: 18}} />Home
        </div>
        <div className={`it ${activeView === 'Inbox' ? 'on' : ''}`} onClick={() => setActiveView('Inbox')}>
          <Inbox style={{width: 18}} />Inbox<span className="b">3</span>
        </div>
        <div className={`it ${activeView === 'My Tasks' ? 'on' : ''}`} onClick={() => setActiveView('My Tasks')}>
          <CheckSquare style={{width: 18}} />My Tasks<span className="n">2</span>
        </div>
        <div className={`it ${activeView === 'Favorites' ? 'on' : ''}`} onClick={() => setActiveView('Favorites')}>
          <Star style={{width: 18}} />Favorites
        </div>
        <div className="it" onClick={() => setIsSearchOpen(true)}>
          <Search style={{width: 18}} />Search<kbd>/</kbd>
        </div>
        <div className="it">
          <Bell style={{width: 18}} />Notifications<span className="n">4</span>
        </div>

        <div className="hd">WORKSPACE</div>
        {workspaceNavItems.map(item => {
          const Icon = item.icon;
          return (
            <div key={item.label} className={`it ${activeView === item.view ? 'on' : ''}`} onClick={() => setActiveView(item.view as any)}>
              <Icon style={{width: 18}} />{item.label}
            </div>
          );
        })}

        <div className="hd">PROJECTS</div>
        {sbIndices.map((k, i) => {
          const p = INITIAL_PROJECTS[k];
          const isSelected = activeView === 'Project' && p.name === selectedProject;
          return (
            <React.Fragment key={p.id}>
              <div className={`pi ${isSelected ? 'on' : ''}`} onClick={() => openProject(p.name)}>
                <i className={sbiClasses[i]}><Folder style={{width: 14}} /></i>
                {p.name}
                {p.favorite && <Star className="st" style={{width: 15, color: 'var(--am)'}} />}
                {p.locked && <Lock className="st" style={{width: 15}} />}
                <s style={{ background: projectColors[i] }}></s>
              </div>
              {isProjectOpen && isSelected && (
                <div className="sbx">
                  {subItems.map((s) => {
                    const SubIcon = s.icon;
                    const isSubOn = isSelected && projectTab === s.name;
                    return (
                      <div key={s.name} className={`pi ${isSubOn ? 'on' : ''}`} onClick={() => openProject(p.name, s.name as any)}>
                        <SubIcon style={{width: 16}} />{s.name}
                      </div>
                    );
                  })}
                </div>
              )}
            </React.Fragment>
          );
        })}
        <div className="pi"><i><Archive style={{width: 14}} /></i>Archive</div>

        <div className="hd">TEAMS <span style={{fontSize: 18, cursor: 'pointer', marginLeft: 'auto'}} onClick={() => setIsNewTaskOpen(true)}>+</span></div>
        {teamNavItems.map(t => {
          const TeamIcon = t.icon;
          const isTeamOn = activeView === 'Team' && selectedTeam === t.name;
          return (
            <div key={t.name} className={`pi ${isTeamOn ? 'on' : ''}`} onClick={() => openTeam(t.name as any)}>
              <i><TeamIcon style={{width: 14}} /></i>{t.name}
            </div>
          );
        })}
      </div>

      <div className="ft">
        <div className="it"><HelpCircle style={{width: 18}} />Help &amp; resources</div>
        <div className="it"><Settings style={{width: 18}} />Settings</div>
        <div className="me">
          <div className="av on t-i">AM</div>Alex Morgan
          <ArrowUpDown style={{marginLeft: 'auto', width: 14, color: 'var(--mu)'}} />
        </div>
      </div>
    </aside>
  );
};
