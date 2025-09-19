import React, { useState, useEffect } from 'react';
import UserList from './UserList';
import AddRoutineForm from './AddRoutineForm';
import './App.css';

const App = () => {
  const initialUsers = [
    {
      id: 1,
      name: 'Ali',
      avatar: 'public/image/ali.png', 
      routines: [
        { id: 1, name: 'Se réveiller à 7h', completed: true },
        { id: 2, name: 'Aller courir 30 min', completed: false },
      ],
    },
    {
      id: 2,
      name: 'Amal',
      avatar: 'public/image/cc.jpg',
      routines: [
        { id: 3, name: 'Méditer 10 min', completed: true },
        { id: 4, name: 'Yoga 1h', completed: false },
      ],
    },
    {
      id: 3,
      name: 'Ana',
      avatar: 'public/image/vv.jpg',
      routines: [
        { id: 5, name: 'Réviser un cours en ligne', completed: true },
        { id: 6, name: 'Appeler la famille', completed: false },
      ],
    },
  ];

  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(initialUsers[0].id);

  // Charger depuis localStorage
  useEffect(() => {
    const savedUsers = localStorage.getItem('dailyHabitsUsers');
    if (savedUsers) setUsers(JSON.parse(savedUsers));
    else setUsers(initialUsers);
  }, []);

  // Sauvegarder dans localStorage
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem('dailyHabitsUsers', JSON.stringify(users));
    }
  }, [users]);

  // Ajouter une routine
  const addRoutine = (userId, name) => {
    if (!name) return;
    setUsers(users.map(u =>
      u.id === userId
        ? { ...u, routines: [...u.routines, { id: Date.now(), name, completed: false }] }
        : u
    ));
  };

  const toggleRoutine = (userId, routineId) => {
    setUsers(users.map(u =>
      u.id === userId
        ? { ...u, routines: u.routines.map(r => r.id === routineId ? { ...r, completed: !r.completed } : r) }
        : u
    ));
  };

  const cancelRoutine = (userId, routineId) => {
    setUsers(users.map(u =>
      u.id === userId
        ? { ...u, routines: u.routines.map(r => r.id === routineId ? { ...r, completed: false } : r) }
        : u
    ));
  };

  const deleteRoutine = (userId, routineId) => {
    setUsers(users.map(u =>
      u.id === userId
        ? { ...u, routines: u.routines.filter(r => r.id !== routineId) }
        : u
    ));
  };

  return (
    <div className="app">
      <div className="header">
        <h1 className="title">DailyHabits Tracker</h1>
        <AddRoutineForm
          users={users}
          selectedUserId={selectedUserId}
          setSelectedUserId={setSelectedUserId}
          onAddRoutine={addRoutine}
        />
      </div>

      <UserList
        users={users}
        onToggleRoutine={toggleRoutine}
        onDeleteRoutine={deleteRoutine}
        onCancelRoutine={cancelRoutine} // ✅ ajouté ici
      />
    </div>
  );
};

export default App;


