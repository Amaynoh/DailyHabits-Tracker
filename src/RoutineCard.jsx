// src/RoutineCard.jsx
import React from "react";

const RoutineCard = ({ routine, userId, onDeleteRoutine, onToggleRoutine, onCancelRoutine }) => {
  return (
    <div className="routine-card">
      {/* Texte de la routine */}
      <span className={`routine-name ${routine.completed ? "completed-text" : ""}`}>
        {routine.name}
      </span>

      {/* Boutons d'action */}
      <div className="routine-actions">
        {/* Si routine NON terminée → Complete + Delete */}
        {!routine.completed && (
          <>
            <button
              onClick={() => onToggleRoutine(userId, routine.id)}
              className="completion-btn incomplete"
            >
              <svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#10B981"><path d="m381-241.33 443.33-443.34L776.67-732l-396 395.67-197-197.34L136-486l245 244.67Zm0 94.33L42-486l141.67-142L381-430.67l395.33-395.66L919-685 381-147Z"/></svg>
            </button>
            <button
              onClick={() => onDeleteRoutine(userId, routine.id)}
              className="delete-btn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#2F88FF"><path d="M267.33-120q-27.5 0-47.08-19.58-19.58-19.59-19.58-47.09V-740H160v-66.67h192V-840h256v33.33h192V-740h-40.67v553.33q0 27-19.83 46.84Q719.67-120 692.67-120H267.33Zm425.34-620H267.33v553.33h425.34V-740Zm-328 469.33h66.66v-386h-66.66v386Zm164 0h66.66v-386h-66.66v386ZM267.33-740v553.33V-740Z"/></svg>
            </button>
          </>
        )}

        {/* Si routine terminée → Cancel + Delete */}
        {routine.completed && (
          <>
         <button
  onClick={() => onCancelRoutine(userId, routine.id)}
  className="cancel-btn"
>
  <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#F6DF5C">
    <path d="m615-204 56-56 56 56 29-29-56-56 56-56-29-29-56 56-56-56-29 29 56 56-56 56 29 29Zm-471 12v-576l542 216q-40 0-67 5.5T557-525L216-661v109l216 72-216 72v109l210-83q-8 20-12.5 41.5T408-298L144-192Zm528 96q-80 0-136-56t-56-136q0-80 56-136t136-56q80 0 136 56t56 136q0 80-56 136T672-96ZM216-408v-253 362-109Z"/>
  </svg>
</button>

            <button
              onClick={() => onDeleteRoutine(userId, routine.id)}
              className="delete-btn"
            >
               <svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#10B981"><path d="m381-241.33 443.33-443.34L776.67-732l-396 395.67-197-197.34L136-486l245 244.67Zm0 94.33L42-486l141.67-142L381-430.67l395.33-395.66L919-685 381-147Z"/></svg>
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default RoutineCard;
