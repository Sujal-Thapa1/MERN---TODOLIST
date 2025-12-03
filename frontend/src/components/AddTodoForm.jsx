import React, { useState } from "react";
import axios from "axios";

const AddTodoForm = ({ setTodos }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    axios
      .post("http://localhost:5000/api/todos/", { text })
      .then((res) => {
        setTodos((prevTodos) => [...prevTodos, res.data]);
      })
      .catch((err) => console.log(err));
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center mb-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-grow px-4 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Add a new todo..."
      />
      <button
        type="submit"
        className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-r-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Add
      </button>
    </form>
  );
};

export default AddTodoForm;
