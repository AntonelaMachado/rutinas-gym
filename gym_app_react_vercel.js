// Estructura completa de proyecto React para App de Gimnasio con Firebase y gráficas funcionales

/*
Carpetas y archivos principales:

/gym-app
  /public
    index.html
  /src
    App.js
    index.js
    firebase.js
    /components
      ExerciseSelector.js
      RoutinePlanner.js
      ProgressChart.js
    /styles
      App.css
  package.json
  README.md
*/

/* firebase.js */
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, get } from 'firebase/database';

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_AUTH_DOMAIN",
  databaseURL: "TU_DATABASE_URL",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_STORAGE_BUCKET",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const saveRoutine = (userId, routine) => {
  set(ref(db, 'users/' + userId + '/routine'), routine);
};
export const loadRoutine = async (userId) => {
  const snapshot = await get(ref(db, 'users/' + userId + '/routine'));
  return snapshot.exists() ? snapshot.val() : [];
};

/* App.js */
import React, { useState } from 'react';
import ExerciseSelector from './components/ExerciseSelector';
import RoutinePlanner from './components/RoutinePlanner';
import ProgressChart from './components/ProgressChart';
import './styles/App.css';

function App() {
  const [routine, setRoutine] = useState([]);

  return (
    <div className="App">
      <h1>Rutinas de Gimnasio</h1>
      <ExerciseSelector routine={routine} setRoutine={setRoutine} />
      <RoutinePlanner routine={routine} setRoutine={setRoutine} />
      <ProgressChart routine={routine} />
    </div>
  );
}

export default App;

/* ExerciseSelector.js */
import React from 'react';

const exercises = ['Sentadillas', 'Peso Muerto', 'Press de Banca', 'Curl de Bíceps', 'Abdominales'];

export default function ExerciseSelector({ routine, setRoutine }) {
  const addExercise = (exercise) => {
    setRoutine([...routine, { name: exercise, completed: 0 }]);
  };

  return (
    <div>
      <h2>Selecciona Ejercicios</h2>
      {exercises.map((ex, idx) => (
        <button key={idx} onClick={() => addExercise(ex)}>{ex}</button>
      ))}
    </div>
  );
}

/* RoutinePlanner.js */
import React from 'react';
import { saveRoutine } from '../firebase';

export default function RoutinePlanner({ routine, setRoutine }) {
  const save = () => {
    const userId = 'defaultUser';
    saveRoutine(userId, routine);
    alert('Rutina guardada en la nube!');
  };

  return (
    <div>
      <h2>Mi Rutina</h2>
      <ul>
        {routine.map((ex, idx) => (
          <li key={idx}>{ex.name} - Completado: {ex.completed}</li>
        ))}
      </ul>
      <button onClick={save}>Guardar Rutina</button>
    </div>
  );
}

/* ProgressChart.js */
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function ProgressChart({ routine }) {
  const data = routine.map(ex => ({ name: ex.name, completed: ex.completed }));

  return (
    <div>
      <h2>Progreso</h2>
      <BarChart width={500} height={300} data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="completed" fill="#8884d8" />
      </BarChart>
    </div>
  );
}

/* App.css */
.App { text-align: center; font-family: Arial, sans-serif; }
button { margin: 5px; padding: 5px 10px; cursor: pointer; }

/* package.json */
{
  "name": "gym-app",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "firebase": "^10.0.0",
    "recharts": "^2.6.2"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}
