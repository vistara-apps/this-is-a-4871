import React from 'react';
import { X, Calendar, Users, BarChart3, Tag } from 'lucide-react';

const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!isOpen || !project) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-500';
      case 'In Progress': return 'bg-blue-500';
      case 'Planning': return 'bg-yellow-500';
      case 'Review': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-dark-surface border border-dark-border rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-dark-border">
          <h2 className="text-xl font-bold text-white">{project.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-dark-card transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-sm font-medium text-gray-400 mb-2">Description</h3>
            <p className="text-gray-300">{project.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-3 flex items-center gap-2">
                <BarChart3 size={16} />
                Progress
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">Completion</span>
                  <span className="text-white font-medium">{project.progress}%</span>
                </div>
                <div className="w-full bg-dark-border rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-300 ${getStatusColor(project.status)}`}
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)} text-white`}>
                    {project.status}
                  </span>
                  <span className="text-sm text-gray-400">Priority: {project.priority}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-3 flex items-center gap-2">
                <Calendar size={16} />
                Timeline
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">Due Date</span>
                  <span className="text-white font-medium">
                    {new Date(project.dueDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">Days Remaining</span>
                  <span className="text-white font-medium">
                    {Math.ceil((new Date(project.dueDate) - new Date()) / (1000 * 60 * 60 * 24))} days
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-400 mb-3 flex items-center gap-2">
              <Users size={16} />
              Team Members
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.team.map((member, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-dark-card rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-blue-accent flex items-center justify-center text-white text-sm font-medium">
                    {member.split(' ').map(n => n[0]).join('')}
                  </div>
                  <span className="text-gray-300 text-sm">{member}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-400 mb-3 flex items-center gap-2">
              <Tag size={16} />
              Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, index) => (
                <span key={index} className="px-3 py-1 bg-dark-border text-gray-300 text-sm rounded-lg">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-6 border-t border-dark-border">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
          >
            Close
          </button>
          <button className="px-4 py-2 bg-blue-accent text-white rounded-lg hover:bg-blue-hover transition-colors">
            Edit Project
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;