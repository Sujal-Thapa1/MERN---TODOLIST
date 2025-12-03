import React, { useState } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";

const TodoItem = ({ todo, todos, setTodos }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleDelete = () => {
    const originalTodos = [...todos];
    const newTodos = todos.filter((t) => t._id !== todo._id);
    setTodos(newTodos);
    axios.delete(`http://localhost:5000/api/todos/${todo._id}`).catch(() => {
      setTodos(originalTodos);
      alert("Error deleting todo");
    });
  };

  const handleToggle = () => {
    const originalTodos = [...todos];
    const newTodos = todos.map((t) =>
      t._id === todo._id ? { ...t, completed: !t.completed } : t
    );
    setTodos(newTodos);
    axios
      .put(`http://localhost:5000/api/todos/${todo._id}`, {
        completed: !todo.completed,
      })
      .catch(() => {
        setTodos(originalTodos);
        alert("Error updating todo");
      });
  };

  const handleEdit = () => {
    const originalTodos = [...todos];
    const newTodos = todos.map((t) =>
      t._id === todo._id ? { ...t, text: newText } : t
    );
    setTodos(newTodos);
    axios
      .put(`http://localhost:5000/api/todos/${todo._id}`, {
        text: newText,
      })
      .then(() => {
        setIsEditing(false);
      })
      .catch(() => {
        setTodos(originalTodos);
        alert("Error updating todo");
      });
  };

  return (
    <div
      className={`flex items-center justify-between p-4 my-2 rounded-lg transition-all duration-200 ease-in-out ${
        todo.completed
          ? "bg-green-100 text-gray-500"
          : "bg-white shadow-sm hover:shadow-md"
      }`}
    >
      {isEditing ? (
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          className="flex-grow px-2 py-1 border rounded"
        />
      ) : (
        <span
          className={`flex-grow cursor-pointer ${
            todo.completed ? "line-through" : ""
          }`}
          onClick={handleToggle}
        >
          {todo.text}
        </span>
      )}
      <div className="flex items-center">
        {isEditing ? (
          <button
            onClick={handleEdit}
            className="ml-4 text-green-500 hover:text-green-700"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="ml-4 text-blue-500 hover:text-blue-700"
          >
            Edit
          </button>
        )}
        <button
          onClick={handleDelete}
          className="ml-4 text-red-500 hover:text-red-700"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
