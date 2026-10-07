'use client';

import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Search, 
  Sun, 
  Moon, 
  Bell, 
  Plus, 
  ChevronDown,
  Globe,
  Palette,
  Code,
  Megaphone,
  Target
} from 'lucide-react';

export const TopHeader = () => {
  const { 
    activeView, 
    selectedProject, 
    selectedTeam,
    setIsSearchOpen,
    setIsNewTaskOpen 
  } = useNavigation();
  const { theme, toggleTheme } = useTheme();

  const getTeamIcon = (name: string) => {
    switch (name) {
      case 'Design': return <Palette style={{width: 14}} className="text-[var(--v)]" />;
      case 'Engineering': return <Code style={{width: 14}} className="text-[var(--b)]" />;
      case 'Marketing': return <Megaphone style={{width: 14}} className="text-[var(--p)]" />;
      default: return <Target style={{width: 14}} className="text-[var(--a)]" />;
    }
  };

  return (
    <div className="top">
      <div className="lg">g</div>
      <span className="sl">Gr8r Studio &nbsp;/</span>
      <span id="crumb" style={{display: 'flex', gap: 10, alignItems: 'center'}}>
        {activeView === 'Team' ? (
          <>
            <span className="sl">Teams &nbsp;/</span>
            <b>{selectedTeam}</b>
          </>
        ) : activeView === 'Project' ? (
          <>
            <span className="sl">Projects &nbsp;/</span>
            <span style={{color: 'var(--i)', display: 'flex'}}>
              <Globe style={{width: 14}} />
            </span>
            <b>{selectedProject}</b>
          </>
        ) : (
          <b>{activeView}</b>
        )}
      </span>
      <span className="sp"></span>

      <div className="sr" onClick={() => setIsSearchOpen(true)} style={{cursor: 'pointer'}}>
        <Search style={{width: 16}} />
        Search or jump to…
        <kbd>CtrlK</kbd>
      </div>

      <span className="tb" onClick={toggleTheme} title="Toggle theme">
        {theme === 'dark' ? <Sun style={{width: 18}} /> : <Moon style={{width: 18}} />}
      </span>

      <Bell style={{width: 18, cursor: 'pointer', color: 'var(--mu)'}} />

      <button className="bt" onClick={() => setIsNewTaskOpen(true)}>
        <Plus style={{width: 16}} />
        New
        <ChevronDown style={{width: 12}} />
      </button>

      <div className="av t-i" style={{width: 32, height: 32, fontSize: 11}}>AM</div>
    </div>
  );
};
