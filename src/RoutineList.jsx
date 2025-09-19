import React from 'react';
import RoutineCard from './RoutineCard';

const RoutineList = ({ routines, userId, onToggleRoutine, onDeleteRoutine, onCancelRoutine }) => {
  if (!routines.length) return <p className="no-routines">Aucune routine</p>;

  return (
    <div className="routine-list">
      {routines.map(r => (
        <RoutineCard
          key={r.id}
          routine={r}
          userId={userId}
          onToggleRoutine={onToggleRoutine}
          onDeleteRoutine={onDeleteRoutine}
          onCancelRoutine={onCancelRoutine} 
        />
      ))}
    </div>
  );
};

export default RoutineList;
