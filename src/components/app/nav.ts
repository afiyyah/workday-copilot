import {
  BookHeart,
  Bot,
  CalendarCheck,
  FileText,
  HeartHandshake,
  HeartPulse,
  LayoutDashboard,
  Mail,
  Search,
  Wind,
} from "lucide-react";

export const NAV = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard, desc: "Your productivity workspace", group: "Overview" },
  { title: "Smart Email Generator", url: "/email", icon: Mail, desc: "Write professional emails", group: "Productivity" },
  { title: "Meeting Notes Summarizer", url: "/meetings", icon: FileText, desc: "Summaries, decisions, and actions", group: "Productivity" },
  { title: "AI Task Planner", url: "/planner", icon: CalendarCheck, desc: "Priorities and daily schedules", group: "Productivity" },
  { title: "AI Research Assistant", url: "/research", icon: Search, desc: "Summaries, insights, and recommendations", group: "AI assistants" },
  { title: "AI Chatbot", url: "/chat", icon: Bot, desc: "Ask questions about your work", group: "AI assistants" },
  { title: "How Are You Feeling?", url: "/feeling", icon: HeartPulse, desc: "A supportive check-in", group: "Wellbeing" },
  { title: "Daily Self-Care Tips", url: "/self-care", icon: HeartHandshake, desc: "Small steps for your wellbeing", group: "Wellbeing" },
  { title: "Breathing Exercise", url: "/breathing", icon: Wind, desc: "Take a guided breathing break", group: "Wellbeing" },
  { title: "My Journal", url: "/journal", icon: BookHeart, desc: "Write a private reflection", group: "Wellbeing" },
  { title: "Get Help", url: "/help", icon: HeartHandshake, desc: "Find support in South Africa", group: "Support" },
] as const;
