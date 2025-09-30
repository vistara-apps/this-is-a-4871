import React from 'react';
import { CheckCircle, MessageCircle, Play, Upload, FolderOpen } from 'lucide-react';

const ActivityItem = ({ activity }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'task': return CheckCircle;
      case 'comment': return MessageCircle;
      case 'project': return FolderOpen;
      case 'deployment': return Upload;
      default: return Play;
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'task': return 'text-green-400';
      case 'comment': return 'text-blue-400';
      case 'project': return 'text-purple-400';
      case 'deployment': return 'text-orange-400';
      default: return 'text-gray-400';
    }
  };

  const Icon = getActivityIcon(activity.type);

  return (
    <div className="flex items-start gap-3 p-3 hover:bg-dark-card rounded-lg transition-colors">
      <div className={`p-1 rounded-full ${getActivityColor(activity.type)}`}>
        <Icon size={14} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-300">
          <span className="font-medium text-white">{activity.user}</span>
          {' '}{activity.action}{' '}
          <span className="font-medium text-blue-400">{activity.target}</span>
        </p>
        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
      </div>
    </div>
  );
};

export default ActivityItem;