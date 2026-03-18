import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete }) => {
  return (
    <ul className="max-h-96 overflow-y-auto divide-y">
      {todos.length === 0 ? (
        <li className="text-center p-2 text-gray-500">
          No tasks yet, add one above!
        </li>
      ) : (
        todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))
      )}
    </ul>
  );
};

export default TodoList;
