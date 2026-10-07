'use client';

import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopHeader } from '../components/TopHeader';
import { useNavigation } from '../context/NavigationContext';

import { HomeView } from '../components/views/HomeView';
import { InboxView } from '../components/views/InboxView';
import { MyTasksView } from '../components/views/MyTasksView';
import { FavoritesView } from '../components/views/FavoritesView';
import { OverviewView } from '../components/views/OverviewView';
import { ProjectsView } from '../components/views/ProjectsView';
import { TasksView } from '../components/views/TasksView';
import { CalendarView } from '../components/views/CalendarView';
import { MembersView } from '../components/views/MembersView';
import { TeamView } from '../components/views/TeamView';
import { ProjectDetailView } from '../components/views/ProjectDetailView';
import { NewTaskModal } from '../components/NewTaskModal';
import { CommandKModal } from '../components/CommandKModal';

export default function MainPage() {
  const { activeView } = useNavigation();

  const renderCurrentView = () => {
    switch (activeView) {
      case 'Home': return <HomeView />;
      case 'Inbox': return <InboxView />;
      case 'My Tasks': return <MyTasksView />;
      case 'Favorites': return <FavoritesView />;
      case 'Overview': return <OverviewView />;
      case 'Projects': return <ProjectsView />;
      case 'Tasks': return <TasksView />;
      case 'Calendar': return <CalendarView />;
      case 'Members': return <MembersView />;
      case 'Team': return <TeamView />;
      case 'Project': return <ProjectDetailView />;
      default: return <HomeView />;
    }
  };

  return (
    <>
      <Sidebar />
      <main>
        <TopHeader />
        <div id="view" className={activeView === 'Inbox' ? 'inb' : ''}>
          {renderCurrentView()}
        </div>
      </main>

      <NewTaskModal />
      <CommandKModal />
    </>
  );
}
