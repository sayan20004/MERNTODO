import { useState } from "react";
import { createTodo } from "../services/todoApi";

const TodoInput = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    try {
      setLoading(true);
      const { data } = await createTodo({ title, description });
      onAdd(data);
      setTitle("");
      setDescription("");
    } catch (error) {
      console.error("Create failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        value={title}
        placeholder="Add a todo"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        value={description}
        placeholder="Add a description"
        onChange={(e) => setDescription(e.target.value)}
      />
      <button disabled={loading}>
        {loading ? "Adding..." : "Add"}
      </button>
    </form>
  );
};

export default TodoInput;