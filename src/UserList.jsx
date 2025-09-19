import React from 'react';
import UserCard from './UserCard';

const UserList = ({ users, onToggleRoutine, onDeleteRoutine, onCancelRoutine }) => (
  <div className="user-list">
    {users.map(user => (
      <UserCard
        key={user.id}
        user={user}
        onToggleRoutine={onToggleRoutine}
        onDeleteRoutine={onDeleteRoutine}
        onCancelRoutine={onCancelRoutine} // ✅ ajouté ici
      />
    ))}
  </div>
);

export default UserList;

