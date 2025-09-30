import React from 'react';
import { Calendar, Users, MoreHorizontal, Clock, AlertCircle } from 'lucide-react';

const ProjectCard = ({ project, onClick }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-500';
      case 'In Progress': return 'bg-blue-500';
      case 'Planning': return 'bg-yellow-500';
      case 'Review': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return 'text-red-400 bg-red-400/10';
      case 'High': return 'text-orange-400 bg-orange-400/10';
      case 'Medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'Low': return 'text-green-400 bg-green-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const isOverdue = new Date(project.dueDate) < new Date() && project.status !== 'Completed';

  return (
    <div 
      className="bg-dark-card border border-dark-border rounded-xl p-6 hover:bg-dark-card/80 transition-all duration-200 cursor-pointer group"
      onClick={() => onClick(project)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-400 text-sm line-clamp-2 mb-3">
            {project.description}
          </p>
        </div>
        <button className="text-gray-400 hover:text-white p-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal size={16} />
        </button>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)} text-white`}>
          {project.status}
        </span>
        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(project.priority)}`}>
          {project.priority === 'Critical' && <AlertCircle size={12} />}
          {project.priority}
        </span>
        {isOverdue && (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium text-red-400 bg-red-400/10">
            <Clock size={12} />
            Overdue
          </span>
        )}
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
          <span>Progress</span>
          <span>{project.progress}%</span>
        </div>
        <div className="w-full bg-dark-border rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-300 ${getStatusColor(project.status)}`}
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Calendar size={14} />
          <span>{new Date(project.dueDate).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2">
          <Users size={14} className="text-gray-400" />
          <div className="flex -space-x-1">
            {project.team.slice(0, 3).map((member, index) => (
              <div
                key={index}
                className="w-6 h-6 rounded-full bg-blue-accent flex items-center justify-center text-xs font-medium text-white border-2 border-dark-card"
                title={member}
              >
                {member.split(' ').map(n => n[0]).join('')}
              </div>
            ))}
            {project.team.length > 3 && (
              <div className="w-6 h-6 rounded-full bg-gray-600 flex items-center justify-center text-xs font-medium text-white border-2 border-dark-card">
                +{project.team.length - 3}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1">
        {project.tags.slice(0, 3).map((tag, index) => (
          <span key={index} className="px-2 py-1 bg-dark-border text-gray-300 text-xs rounded-md">
            {tag}
          </span>
        ))}
        {project.tags.length > 3 && (
          <span className="px-2 py-1 bg-dark-border text-gray-300 text-xs rounded-md">
            +{project.tags.length - 3}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;