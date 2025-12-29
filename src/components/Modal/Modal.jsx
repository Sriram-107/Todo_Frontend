import React, { useCallback, useState } from "react";
import "./Modal.css";
import postTodo from "../../services/postTodo";
import updateTodo from "../../services/updateTodo";

function Modal({ onClose, fetchData, existingTodo }) {
  console.log(existingTodo);

  const [todoHeading, setTodoHeading] = useState(
    existingTodo && existingTodo.title
  );
  const [todoDescription, setTodoDescription] = useState(
    existingTodo && existingTodo.description
  );
  console.log("modal");

  const handleSubmit = useCallback(async (e) => {
    e.stopPropagation();
    e.preventDefault();
    console.log(todoHeading, todoDescription);
    if (existingTodo) {
      existingTodo.title = todoHeading;
      existingTodo.todoDescription = todoDescription;
      console.log(existingTodo);

      await updateTodo({ existingTodo });
    } else {
      await postTodo(todoHeading, todoDescription);
    }
    onClose();
    fetchData();
  });
  return (
    <section className="modal-container" onClick={onClose}>
      <form
        action=""
        className="modal-content"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <input
          type="text"
          value={todoHeading}
          placeholder="Heading"
          onChange={(e) => setTodoHeading(e.target.value)}
        />
        <textarea
          type="text"
          value={todoDescription}
          placeholder="Description"
          onChange={(e) => setTodoDescription(e.target.value)}
        />
        <button type="submit" onClick={handleSubmit}>
          {existingTodo ? "Update" : "Add"}
        </button>
      </form>
    </section>
  );
}

export default React.memo(Modal);
