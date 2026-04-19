import React, { useState, useEffect } from 'react';
import TodoList from './TodoList';

const Card = () => {
  const [todos, setTodos] = useState([]);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('theme', JSON.stringify(darkMode));
    } catch (err) {
      console.error("Erreur de stockage", err);
    }
  }, [darkMode]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        const data = await response.json();
        setTodos(data);
      } catch (err) {
        console.error("Erreur de récupération des données", err);
      }
    };
    fetchData();
  }, []);

  const styles = {
    card: {
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
      color: darkMode ? '#fff' : '#333',
      padding: '20px',
      borderRadius: '15px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      width: '320px',
      transition: '0.3s'
    },
    btn: {
      backgroundColor: darkMode ? '#ff9f43' : '#54a0ff',
      color: 'white',
      border: 'none',
      padding: '10px',
      borderRadius: '8px',
      cursor: 'pointer',
      width: '100%'
    }
  };

  return (
    <div style={styles.card}>
      <h3>Mes Tâches</h3>
      <button style={styles.btn} onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? 'Mode Clair' : 'Mode Sombre'}
      </button>
      <hr style={{ margin: '15px 0', opacity: 0.2 }} />
      <TodoList todos={todos} />
    </div>
  );
};

export default Card;
