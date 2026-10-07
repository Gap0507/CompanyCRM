'use client';

import React, { useEffect, useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Search, Globe, Folder, CheckSquare, X } from 'lucide-react';
import { INITIAL_PROJECTS } from '../data/mockData';

export const CommandKModal = () => {
  const { isSearchOpen, setIsSearchOpen, openProject, setActiveView } = useNavigation();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const filteredProjects = INITIAL_PROJECTS.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div 
      style={{ 
        position: 'fixed', 
        inset: 0, 
        zIndex: 50, 
        background: 'rgba(0,0,0,0.6)', 
        backdropFilter: 'blur(2px)', 
        display: 'flex', 
        alignItems: 'flex-start', 
        justifyContent: 'center', 
        paddingTop: '12vh' 
      }}
      onClick={() => setIsSearchOpen(false)}
    >
      <div 
        className="card" 
        style={{ 
          width: '100%', 
          maxWidth: 580, 
          display: 'flex', 
          flexDirection: 'column', 
          margin: '0 20px', 
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          border: '1px solid var(--ring)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', borderBottom: '1px solid var(--bd)' }}>
          <Search style={{ width: 18, color: 'var(--mu)' }} />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search projects…"
            style={{ 
              flex: 1, 
              background: 'transparent', 
              border: 'none', 
              outline: 'none', 
              color: 'var(--tx)', 
              fontSize: 16,
              fontFamily: 'inherit'
            }}
            autoFocus
          />
          <button 
            onClick={() => setIsSearchOpen(false)} 
            style={{ background: 'var(--el)', border: '1px solid var(--bd)', borderRadius: 6, padding: '4px', cursor: 'pointer', color: 'var(--t2)', display: 'grid', placeItems: 'center' }}
          >
            <X style={{ width: 14 }} />
          </button>
        </div>

        <style>{`
          .cmd-scroll::-webkit-scrollbar { display: none; }
          .cmd-scroll { scrollbar-width: none; -ms-overflow-style: none; }
        `}</style>
        <div className="cmd-scroll" style={{ padding: '8px 12px 14px', maxHeight: '50vh', overflowY: 'auto' }}>
          <div className="hd" style={{ padding: '14px 10px 8px' }}>PROJECTS</div>
          {filteredProjects.map((p) => (
            <div 
              key={p.id} 
              className="pi" 
              onClick={() => {
                openProject(p.name);
                setIsSearchOpen(false);
              }}
            >
              <i className={`t-${p.colorTag || 'i'}`}><Globe style={{width: 14}} /></i>
              {p.name}
              <span style={{ marginLeft: 'auto', color: 'var(--mu)', fontSize: 13 }}>{p.due}</span>
            </div>
          ))}
          
          <div className="hd" style={{ padding: '18px 10px 8px' }}>QUICK NAV</div>
          <div 
            className="pi" 
            onClick={() => { setActiveView('Overview'); setIsSearchOpen(false); }}
          >
            <i className="t-a"><Folder style={{width: 14}} /></i>
            Workspace Overview
          </div>
          <div 
            className="pi" 
            onClick={() => { setActiveView('My Tasks'); setIsSearchOpen(false); }}
          >
            <i className="t-g"><CheckSquare style={{width: 14}} /></i>
            My Tasks
          </div>
        </div>
      </div>
    </div>
  );
};
