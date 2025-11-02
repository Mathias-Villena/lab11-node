"use client";

import { create } from "zustand";
import { Project, TeamMember, Task, AppSettings } from "./types";

interface AppStore {
  projects: Project[];
  teamMembers: TeamMember[];
  tasks: Task[];
  settings: AppSettings;
  
  addProject: (project: Project) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  
  addTeamMember: (member: TeamMember) => void;
  updateTeamMember: (userId: string, member: Partial<TeamMember>) => void;
  deleteTeamMember: (userId: string) => void;
  
  addTask: (task: Task) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  
  updateSettings: (settings: Partial<AppSettings>) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  projects: [
    {
      id: "1",
      title: "E-commerce Platform",
      description: "Plataforma de comercio electrónico con Next.js",
      category: "web",
      priority: "high",
      status: "En progreso",
      progress: 65,
      teamMembers: ["1", "2"],
      createdAt: new Date("2025-01-01"),
    },
    {
      id: "2",
      title: "Mobile App",
      description: "Aplicación móvil con React Native",
      category: "mobile",
      priority: "medium",
      status: "En revisión",
      progress: 90,
      teamMembers: ["3"],
      createdAt: new Date("2025-01-15"),
    },
  ],
  
  teamMembers: [
    {
      userId: "1",
      role: "Frontend Developer",
      name: "María García",
      email: "maria@example.com",
      position: "Senior Developer",
      birthdate: "1990-05-15",
      phone: "+51 999 888 777",
      projectId: "1",
      isActive: true,
    },
    {
      userId: "2",
      role: "Backend Developer",
      name: "Juan Pérez",
      email: "juan@example.com",
      position: "Tech Lead",
      birthdate: "1988-03-20",
      phone: "+51 999 777 666",
      projectId: "1",
      isActive: true,
    },
    {
      userId: "3",
      role: "UI/UX Designer",
      name: "Ana López",
      email: "ana@example.com",
      position: "Design Lead",
      birthdate: "1992-07-10",
      phone: "+51 999 666 555",
      projectId: "2",
      isActive: false,
    },
  ],
  
  tasks: [
    {
      id: "1",
      description: "Implementar autenticación",
      projectId: "1",
      status: "En progreso",
      priority: "Alta",
      userId: "1",
      deadline: "2025-11-15",
    },
    {
      id: "2",
      description: "Diseñar pantalla de perfil",
      projectId: "2",
      status: "Pendiente",
      priority: "Media",
      userId: "3",
      deadline: "2025-11-20",
    },
  ],
  
  settings: {
    notifications: true,
    emailAlerts: false,
    theme: "light",
    language: "es",
    timezone: "America/Lima",
  },
  
  addProject: (project) =>
    set((state) => ({ projects: [...state.projects, project] })),
  updateProject: (id, project) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === id ? { ...p, ...project } : p
      ),
    })),
  deleteProject: (id) =>
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== id),
    })),
  
  addTeamMember: (member) =>
    set((state) => ({ teamMembers: [...state.teamMembers, member] })),
  updateTeamMember: (userId, member) =>
    set((state) => ({
      teamMembers: state.teamMembers.map((m) =>
        m.userId === userId ? { ...m, ...member } : m
      ),
    })),
  deleteTeamMember: (userId) =>
    set((state) => ({
      teamMembers: state.teamMembers.filter((m) => m.userId !== userId),
    })),
  
  addTask: (task) =>
    set((state) => ({ tasks: [...state.tasks, task] })),
  updateTask: (id, task) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...task } : t)),
    })),
  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    })),
  
  updateSettings: (settings) =>
    set((state) => ({ settings: { ...state.settings, ...settings } })),
}));