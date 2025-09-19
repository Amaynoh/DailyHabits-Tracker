import React from 'react';
import RoutineList from './RoutineList';

const UserCard = ({ user, onToggleRoutine, onDeleteRoutine, onCancelRoutine }) => {
  const progress = user.routines.length
    ? Math.round((user.routines.filter(r => r.completed).length / user.routines.length) * 100)
    : 0;

  return (
    <div className="user-card">
      <div className="user-header">
        <div className="user-avatar">
          <img src={user.avatar} alt={user.name} className="avatar-image" />
        </div>
        <h3 className="user-name">{user.name}</h3>
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <RoutineList
        routines={user.routines}
        userId={user.id}
        onToggleRoutine={onToggleRoutine}
        onDeleteRoutine={onDeleteRoutine}
        onCancelRoutine={onCancelRoutine} 
      />

      <div className="user-progress">
        <span>Progression: {progress}%</span>
      </div>
    </div>
  );
};

export default UserCard;
