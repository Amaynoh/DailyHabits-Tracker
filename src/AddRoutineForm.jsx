import React, { useState } from 'react';

const AddRoutineForm = ({ users, selectedUserId, setSelectedUserId, onAddRoutine }) => {
  const [newRoutine, setNewRoutine] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newRoutine.trim()) return;
    onAddRoutine(selectedUserId, newRoutine.trim());
    setNewRoutine('');
  };

  return (
    <form className="add-routine-form" onSubmit={handleSubmit}>
      {/* Sélection utilisateur */}
      <select
        value={selectedUserId}
        onChange={(e) => setSelectedUserId(Number(e.target.value))}
        className="user-filter"
      >
        {users.map(user => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Ajoute routine..."
        value={newRoutine}
        onChange={(e) => setNewRoutine(e.target.value)}
        className="routine-input"
      />
      <button type="submit" className="add-btn">
        ➕ Ajoute
      </button>
    </form>
  );
};

export default AddRoutineForm;




