export const projects = [
  {
    id: 1,
    title: "Website Redesign",
    description: "Complete overhaul of company website with modern UI/UX",
    status: "In Progress",
    priority: "High",
    progress: 75,
    dueDate: "2024-01-30",
    team: ["John Doe", "Jane Smith", "Mike Johnson"],
    tags: ["Design", "Frontend", "React"]
  },
  {
    id: 2,
    title: "Mobile App Development",
    description: "Native iOS and Android app for customer portal",
    status: "Planning",
    priority: "Medium",
    progress: 25,
    dueDate: "2024-03-15",
    team: ["Sarah Wilson", "Tom Brown"],
    tags: ["Mobile", "iOS", "Android"]
  },
  {
    id: 3,
    title: "Database Migration",
    description: "Migrate legacy database to cloud infrastructure",
    status: "Review",
    priority: "High",
    progress: 90,
    dueDate: "2024-01-15",
    team: ["Alex Chen", "Lisa Park"],
    tags: ["Backend", "Database", "Cloud"]
  },
  {
    id: 4,
    title: "API Documentation",
    description: "Comprehensive API documentation for developers",
    status: "Completed",
    priority: "Low",
    progress: 100,
    dueDate: "2024-01-10",
    team: ["David Kim"],
    tags: ["Documentation", "API"]
  },
  {
    id: 5,
    title: "Security Audit",
    description: "Complete security assessment and vulnerability testing",
    status: "In Progress",
    priority: "Critical",
    progress: 60,
    dueDate: "2024-02-01",
    team: ["Emma Davis", "Ryan Lee"],
    tags: ["Security", "Testing"]
  },
  {
    id: 6,
    title: "Performance Optimization",
    description: "Improve application performance and loading times",
    status: "Planning",
    priority: "Medium",
    progress: 15,
    dueDate: "2024-02-28",
    team: ["Kevin Zhang", "Maria Garcia"],
    tags: ["Performance", "Optimization"]
  }
];

export const teamMembers = [
  { id: 1, name: "John Doe", role: "Frontend Developer", avatar: "JD", status: "online" },
  { id: 2, name: "Jane Smith", role: "UI/UX Designer", avatar: "JS", status: "away" },
  { id: 3, name: "Mike Johnson", role: "Backend Developer", avatar: "MJ", status: "online" },
  { id: 4, name: "Sarah Wilson", role: "Mobile Developer", avatar: "SW", status: "offline" },
  { id: 5, name: "Tom Brown", role: "DevOps Engineer", avatar: "TB", status: "online" },
  { id: 6, name: "Alex Chen", role: "Database Admin", avatar: "AC", status: "away" },
  { id: 7, name: "Lisa Park", role: "Project Manager", avatar: "LP", status: "online" },
  { id: 8, name: "David Kim", role: "Technical Writer", avatar: "DK", status: "offline" }
];

export const recentActivities = [
  {
    id: 1,
    user: "John Doe",
    action: "completed task",
    target: "Homepage Design",
    time: "2 minutes ago",
    type: "task"
  },
  {
    id: 2,
    user: "Jane Smith",
    action: "updated project",
    target: "Website Redesign",
    time: "15 minutes ago",
    type: "project"
  },
  {
    id: 3,
    user: "Mike Johnson",
    action: "added comment to",
    target: "API Integration",
    time: "1 hour ago",
    type: "comment"
  },
  {
    id: 4,
    user: "Sarah Wilson",
    action: "started working on",
    target: "Mobile App UI",
    time: "2 hours ago",
    type: "task"
  },
  {
    id: 5,
    user: "Tom Brown",
    action: "deployed to",
    target: "Staging Environment",
    time: "3 hours ago",
    type: "deployment"
  }
];

export const stats = {
  totalProjects: 6,
  activeProjects: 3,
  completedTasks: 47,
  pendingTasks: 23,
  teamMembers: 8,
  onlineMembers: 4
};