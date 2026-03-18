const TodoHeader = ({ todos }) => {
  return (
    <div className="bg-indigo-600 p-6">
      <h1 className="text-white text-2xl font-semibold text-center">
        My Todo List
      </h1>
      <div className="flex justify-between text-indigo-100 mt-2 text-sm">
        <span>Total: {todos.length}</span>
        <span>Completed: {todos.filter(todo => todo.completed).length}</span>
        <span>Pending: {todos.filter(todo => !todo.completed).length}</span>
      </div>
    </div>
  );
};

export default TodoHeader;
