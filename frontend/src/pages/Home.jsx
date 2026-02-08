import { useEffect, useState } from "react";
import Header from "../components/Header";
import TodoInput from "../components/TodoInput";
import TodoList from "../components/TodoList";
import { getTodos, deleteTodo, updateTodo } from "../services/todoApi";

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const { data } = await getTodos();
        setTodos(data);
      } catch {
        setError("Failed to load todos");
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  const addTodoHandler = (todo) => {
    setTodos((prev) => [todo, ...prev]);
  };

  const deleteHandler = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch {
      setError("Delete failed");
    }
  };

  const toggleHandler = async (id, completed) => {
    try {
      const { data } = await updateTodo(id, { completed: !completed });
      setTodos((prev) =>
        prev.map((t) => (t._id === id ? data : t))
      );
    } catch {
      setError("Update failed");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <Header />
      <TodoInput onAdd={addTodoHandler} />
      <TodoList
        todos={todos}
        onDelete={deleteHandler}
        onToggle={toggleHandler}
      />
    </>
  );
};

export default Home;