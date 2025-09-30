import React, { useState } from 'react';
import { Search, Filter, Grid3X3, List, FolderOpen, CheckSquare, Users, TrendingUp } from 'lucide-react';
import ProjectCard from './ProjectCard';
import TeamMember from './TeamMember';
import ActivityItem from './ActivityItem';
import StatsCard from './StatsCard';
import ProjectModal from './ProjectModal';
import { projects, teamMembers, recentActivities, stats } from '../data/mockData';

const Dashboard = ({ activeSection }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const renderDashboardContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Total Projects"
                value={stats.totalProjects}
                subtitle="2 completed this month"
                icon={FolderOpen}
                color="blue"
              />
              <StatsCard
                title="Active Projects"
                value={stats.activeProjects}
                subtitle="3 in progress"
                icon={TrendingUp}
                color="green"
              />
              <StatsCard
                title="Completed Tasks"
                value={stats.completedTasks}
                subtitle="+12 from last week"
                icon={CheckSquare}
                color="orange"
              />
              <StatsCard
                title="Team Members"
                value={stats.teamMembers}
                subtitle={`${stats.onlineMembers} online now`}
                icon={Users}
                color="purple"
              />
            </div>

            {/* Recent Projects */}
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Recent Projects</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {projects.slice(0, 3).map(project => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onClick={handleProjectClick}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      case 'projects':
      case 'all-projects':
      case 'my-projects':
        return (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white">Projects</h1>
                <p className="text-gray-400 mt-1">{filteredProjects.length} projects found</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-dark-card border border-dark-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-accent w-64"
                  />
                </div>
                <button className="p-2 bg-dark-card border border-dark-border rounded-lg text-gray-400 hover:text-white hover:bg-dark-border transition-colors">
                  <Filter size={18} />
                </button>
                <div className="flex border border-dark-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-blue-accent text-white' : 'bg-dark-card text-gray-400 hover:text-white'}`}
                  >
                    <Grid3X3 size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-blue-accent text-white' : 'bg-dark-card text-gray-400 hover:text-white'}`}
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Projects Grid */}
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6"
              : "space-y-4"
            }>
              {filteredProjects.map(project => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={handleProjectClick}
                />
              ))}
            </div>
          </div>
        );

      case 'team':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Team</h1>
                <p className="text-gray-400 mt-1">{teamMembers.length} team members</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map(member => (
                <div key={member.id} className="bg-dark-card border border-dark-border rounded-xl p-4">
                  <TeamMember member={member} />
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-white mb-2">Coming Soon</h2>
              <p className="text-gray-400">This section is under development</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex-1 bg-dark-bg min-h-screen">
      <div className="flex h-screen">
        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 lg:p-8">
            {renderDashboardContent()}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 bg-dark-surface border-l border-dark-border overflow-y-auto hidden xl:block">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Team Activity</h3>
            <div className="space-y-2">
              {recentActivities.map(activity => (
                <ActivityItem key={activity.id} activity={activity} />
              ))}
            </div>
          </div>

          <div className="p-6 border-t border-dark-border">
            <h3 className="text-lg font-semibold text-white mb-4">Online Team</h3>
            <div className="space-y-2">
              {teamMembers.filter(member => member.status === 'online').map(member => (
                <TeamMember key={member.id} member={member} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;