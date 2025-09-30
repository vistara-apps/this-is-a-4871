import React, { useState } from 'react';
import { 
  Home, 
  FolderOpen, 
  CheckSquare, 
  Users, 
  Calendar, 
  BarChart3, 
  Settings, 
  ChevronDown,
  ChevronRight,
  Plus
} from 'lucide-react';

const Sidebar = ({ activeSection, setActiveSection }) => {
  const [expandedSections, setExpandedSections] = useState({
    projects: true,
    tasks: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'projects', label: 'Projects', icon: FolderOpen, hasSubmenu: true },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare, hasSubmenu: true },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const projectSubmenu = [
    { id: 'all-projects', label: 'All Projects' },
    { id: 'my-projects', label: 'My Projects' },
    { id: 'archived', label: 'Archived' }
  ];

  const taskSubmenu = [
    { id: 'my-tasks', label: 'My Tasks' },
    { id: 'assigned', label: 'Assigned to Me' },
    { id: 'completed', label: 'Completed' }
  ];

  return (
    <div className="w-64 bg-dark-surface border-r border-dark-border h-screen overflow-y-auto">
      <div className="p-6 border-b border-dark-border">
        <h1 className="text-xl font-bold text-white">ProjectHub</h1>
        <p className="text-sm text-gray-400 mt-1">Workspace</p>
      </div>

      <nav className="p-4 space-y-2">
        <button className="w-full flex items-center justify-center gap-2 bg-blue-accent text-white px-3 py-2 rounded-lg hover:bg-blue-hover transition-colors mb-4">
          <Plus size={16} />
          <span className="text-sm font-medium">New Project</span>
        </button>

        {menuItems.map((item) => (
          <div key={item.id}>
            <button
              onClick={() => {
                setActiveSection(item.id);
                if (item.hasSubmenu) {
                  toggleSection(item.id);
                }
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                activeSection === item.id 
                  ? 'bg-blue-accent text-white' 
                  : 'text-gray-300 hover:bg-dark-card hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={18} />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              {item.hasSubmenu && (
                expandedSections[item.id] ? <ChevronDown size={16} /> : <ChevronRight size={16} />
              )}
            </button>

            {item.hasSubmenu && expandedSections[item.id] && (
              <div className="ml-6 mt-1 space-y-1">
                {(item.id === 'projects' ? projectSubmenu : taskSubmenu).map((subItem) => (
                  <button
                    key={subItem.id}
                    onClick={() => setActiveSection(subItem.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeSection === subItem.id
                        ? 'bg-blue-accent/20 text-blue-400'
                        : 'text-gray-400 hover:bg-dark-card hover:text-gray-300'
                    }`}
                  >
                    {subItem.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;