'use client';

import React, { createContext, useContext, useState } from 'react';
import { ViewType, ProjectTab, TeamName } from '../types/crm';

interface NavigationContextType {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  selectedProject: string;
  setSelectedProject: (projName: string) => void;
  projectTab: ProjectTab;
  setProjectTab: (tab: ProjectTab) => void;
  isProjectOpen: boolean;
  setIsProjectOpen: (open: boolean) => void;
  selectedTeam: TeamName;
  setSelectedTeam: (team: TeamName) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isNewTaskOpen: boolean;
  setIsNewTaskOpen: (open: boolean) => void;
  openProject: (name: string, tab?: ProjectTab) => void;
  openTeam: (name: TeamName) => void;
}

const NavigationContext = createContext<NavigationContextType>({
  activeView: 'Home',
  setActiveView: () => {},
  selectedProject: 'Website Redesign',
  setSelectedProject: () => {},
  projectTab: 'Board',
  setProjectTab: () => {},
  isProjectOpen: false,
  setIsProjectOpen: () => {},
  selectedTeam: 'Design',
  setSelectedTeam: () => {},
  isSearchOpen: false,
  setIsSearchOpen: () => {},
  isNewTaskOpen: false,
  setIsNewTaskOpen: () => {},
  openProject: () => {},
  openTeam: () => {},
});

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [activeView, setActiveView] = useState<ViewType>('Home');
  const [selectedProject, setSelectedProject] = useState<string>('Website Redesign');
  const [projectTab, setProjectTab] = useState<ProjectTab>('Board');
  const [isProjectOpen, setIsProjectOpen] = useState<boolean>(false);
  const [selectedTeam, setSelectedTeam] = useState<TeamName>('Design');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isNewTaskOpen, setIsNewTaskOpen] = useState<boolean>(false);

  const openProject = (name: string, tab: ProjectTab = 'Board') => {
    setSelectedProject(name);
    setProjectTab(tab);
    setIsProjectOpen(true);
    setActiveView('Project');
  };

  const openTeam = (team: TeamName) => {
    setSelectedTeam(team);
    setActiveView('Team');
  };

  return (
    <NavigationContext.Provider
      value={{
        activeView,
        setActiveView,
        selectedProject,
        setSelectedProject,
        projectTab,
        setProjectTab,
        isProjectOpen,
        setIsProjectOpen,
        selectedTeam,
        setSelectedTeam,
        isSearchOpen,
        setIsSearchOpen,
        isNewTaskOpen,
        setIsNewTaskOpen,
        openProject,
        openTeam,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export const useNavigation = () => useContext(NavigationContext);
