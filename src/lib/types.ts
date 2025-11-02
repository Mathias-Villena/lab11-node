export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  progress: number;
  teamMembers: string[]; // IDs de miembros
  createdAt: Date;
}

export interface TeamMember {
  userId: string;
  role: string;
  name: string;
  email: string;
  position: string;
  birthdate: string;
  phone: string;
  projectId: string;
  isActive: boolean;
}

export interface Task {
  id: string;
  description: string;
  projectId: string;
  status: string;
  priority: string;
  userId: string;
  deadline: string;
}

export interface AppSettings {
  notifications: boolean;
  emailAlerts: boolean;
  theme: string;
  language: string;
  timezone: string;
}