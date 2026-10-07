export type ViewType = 
  | 'Home' 
  | 'Inbox' 
  | 'My Tasks' 
  | 'Favorites' 
  | 'Overview' 
  | 'Projects' 
  | 'Tasks' 
  | 'Calendar' 
  | 'Timeline' 
  | 'Members' 
  | 'Activity' 
  | 'Team' 
  | 'Project';

export type ProjectTab = 
  | 'Overview' 
  | 'Board' 
  | 'List' 
  | 'Table' 
  | 'Calendar' 
  | 'Timeline' 
  | 'Files' 
  | 'Activity' 
  | 'High priority';

export type TeamName = 'Design' | 'Engineering' | 'Marketing' | 'Product';

export type Priority = 'Urgent' | 'High' | 'Medium' | 'Low';

export type StatusKey = 'prog' | 'risk' | 'plan' | 'hold' | 'done';

export interface ProjectItem {
  id: string;
  name: string;
  icon: string;
  colorTag: 'i' | 'p' | 'g' | 'a' | 'v' | 'b';
  status: StatusKey;
  description: string;
  pct: number;
  completedTasks: number;
  totalTasks: number;
  due: string;
  lastActive: string;
  teamMembers: string[];
  leadCode: string;
  leadName: string;
  openTasksCount: number;
  overdueCount: number;
  favorite?: boolean;
  locked?: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
  project: string;
  colorTag: string;
  dueDate: string;
  priority: Priority;
  completed: boolean;
  assignee?: string;
  status?: string;
  dateColor?: string;
  labels?: string[];
  subtasksDone?: number;
  subtasksTotal?: number;
  commentsCount?: number;
  attachmentsCount?: number;
}

export interface BoardTask {
  id: string;
  title: string;
  assignee: string;
  priority: Priority;
  dueDate: string;
  labels: string[];
  dateColor?: string;
  subtasksDone?: number;
  subtasksTotal?: number;
  commentsCount?: number;
  attachmentsCount?: number;
}

export interface BoardColumn {
  id: string;
  title: string;
  tasks: BoardTask[];
}

export interface ActivityMessage {
  id: string;
  avatar: string;
  author: string;
  actionText: string;
  subText: string;
  project: string;
  colorTag: string;
  timeAgo: string;
  iconType: string;
  unread: boolean;
}

export interface TeamMember {
  code: string;
  name: string;
  emailPrefix: string;
  role: string;
  team: string;
  teamIcon: string;
  activeProjectsCount: number;
  tasksCount: number;
  lastActive: string;
  status: 'a' | 'i';
}
