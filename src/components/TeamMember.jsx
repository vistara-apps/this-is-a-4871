import React from 'react';

const TeamMember = ({ member }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-dark-card transition-colors">
      <div className="relative">
        <div className="w-10 h-10 rounded-full bg-blue-accent flex items-center justify-center text-white font-medium">
          {member.avatar}
        </div>
        <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-dark-surface ${getStatusColor(member.status)}`} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-white font-medium text-sm truncate">{member.name}</h4>
        <p className="text-gray-400 text-xs truncate">{member.role}</p>
      </div>
    </div>
  );
};

export default TeamMember;