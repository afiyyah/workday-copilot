import { Bot, CalendarCheck, FileText, LayoutDashboard, Mail, Search } from "lucide-react";

export const NAV = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard, desc: "Overview of your AI tools" },
  { title: "Email Generator", url: "/email", icon: Mail, desc: "Draft polished emails in seconds" },
  { title: "Meeting Summarizer", url: "/meetings", icon: FileText, desc: "Turn notes into decisions and action items" },
  { title: "Task Planner", url: "/planner", icon: CalendarCheck, desc: "Prioritize and time-block your day" },
  { title: "Research Assistant", url: "/research", icon: Search, desc: "Structured briefings on any topic" },
  { title: "AI Chat", url: "/chat", icon: Bot, desc: "Ask anything about your work" },
] as const;
