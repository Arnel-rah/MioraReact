import React from 'react';

const TodoList = ({ todos }) => {
  return (
    <ul style={{ listStyle: 'none', padding: 0, textAlign: 'left' }}>
      {todos.slice(0, 6).map((todo) => (
        <li key={todo.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
          <input type="checkbox" checked={todo.completed} readOnly />
          <span style={{ marginLeft: '10px' }}>{todo.title}</span>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
