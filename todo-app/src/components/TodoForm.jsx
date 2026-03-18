import { useState } from 'react';

const TodoForm = ({ onAdd }) => {
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = e => {
    e.preventDefault();

    if (newTodo.trim() === '') return;
    onAdd(newTodo);
    setNewTodo('');
  };

  return (
    <form className="p-4 border-b" onSubmit={handleSubmit}>
      <div className="flex gap-1">
        <input
          type="text"
          placeholder="Add a new task"
          className="border border-gray-400 grow p-2 rounded-l-sm focus:outline-none focus:ring-1 focus:ring-indigo-400"
          onChange={e => setNewTodo(e.target.value)}
          value={newTodo}
        />
        <button
          type="submit"
          className="flex rounded-r-sm items-center bg-indigo-600 text-white p-2"
        >
          Add
        </button>
      </div>
    </form>
  );
};

export default TodoForm;
