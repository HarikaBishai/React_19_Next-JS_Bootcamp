import { useEffect, useState } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoHeader from './components/TodoHeader';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = text => {
    const todo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos(prev => [...prev, todo]);
  };

  const deleteTodo = id => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const toggleTaskStatus = id => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="flex items-center justify-center p-4 bg-linear-to-br from-indigo-500 to-purple-600 min-h-screen">
      <div className="bg-white w-full max-w-full overflow-hidden shadow-xl rounded-sm">
        <TodoHeader todos={todos} />
        <TodoForm onAdd={handleAddTodo} />
        <TodoList
          todos={todos}
          onToggle={toggleTaskStatus}
          onDelete={deleteTodo}
        />
      </div>
    </div>
  );
}

export default App;
