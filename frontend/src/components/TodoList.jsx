import TodoItem from "./TodoItem";

const TodoList = ({ todos, onDelete, onToggle }) => {
  if (!todos.length) return <p>No todos yet</p>;

  return (
    <>
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </>
  );
};

export default TodoList;