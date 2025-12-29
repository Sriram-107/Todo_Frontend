import React, { useCallback, useEffect, useRef, useState } from "react";
import Input from "../../components/Input/Input";
import AddIcon from "../../assets/images/add-icon.png";
import "./Dashboard.css";
import Modal from "../../components/Modal/Modal";
import getNotTodo from "../../services/getNotTodo";
import { IoIosCheckboxOutline } from "react-icons/io";
import { IoIosCheckbox } from "react-icons/io";
import { FiEdit } from "react-icons/fi";
import { MdDeleteForever } from "react-icons/md";
import deleteNotTodo from "../../services/deleteTodo";
import updateTodo from "../../services/updateTodo";

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const onClose = useCallback(() => {
    setIsModalOpen(false);
  }, []);
  const [todoList, settodoList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [existingTodo, setExistingTodo] = useState(null);
  const [modalType, setModalType] = useState(null);
  const todoDate = useRef(new Date().toISOString().slice(0, 10));
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  // fetch TodoList from DB.
  const fetchData = async () => {
    setLoading(true);
    const response = await getNotTodo(todoDate.current);
    setLoading(false);
    if (response.status === 200) {
      settodoList(response.body);
    } else {
      setError("Error" + `${response.status}`);
    }
    console.log(todoList);

    console.log(response);
  };
  useEffect(() => {
    fetchData();
  }, [onClose]);

  const handleDelete = useCallback(async (todo_id) => {
    setLoading(true);
    const response = await deleteNotTodo(todo_id);
    setLoading(false);
    if (response.status === 204) {
      console.log("Deleted");

      console.log(todoList);
      settodoList((prevList) =>
        prevList.filter((item) => item.todo_id !== todo_id)
      );
    } else {
      setError("Error" + ``);
    }

    console.log(response);
  }, []);

  const handleUpdate = useCallback(async (todo_id, isCompleted) => {
    setLoading(true);
    const response = await updateTodo({ todo_id, isCompleted });
    setLoading(false);
    if (response?.status === 500) {
      setError("Error" + `${response.status}`);
    } else {
      console.log("Updated");
      await fetchData();
      console.log(todoList);
    }

    console.log(response);
  }, []);

  return (
    <div className={`main-container`}>
      <section className="header">
        <h1>To-Do List</h1>
      </section>
      <div
        className="add-todo"
        onClick={(e) => {
          e.stopPropagation();
          setModalType("add");
          setIsModalOpen(true);
        }}
      >
        <img src={AddIcon} alt="Add Image" />
        <span>Add Not Todo</span>
      </div>
      <input
        type="date"
        name="task-date"
        value={todoDate.current}
        id="task-date"
        onChange={(e) => {
          const newDate = e.target.value;
          todoDate.current = newDate;
          fetchData();
        }}
      />
      {isModalOpen && (
        <Modal
          onClose={onClose}
          fetchData={fetchData}
          existingTodo={modalType === "update" ? existingTodo : ""}
        />
      )}
      <h2>
        {todoDate.current.split("-")[2] +
          "th " +
          months[todoDate.current.split("-")[1] - 1]}{" "}
        Tasks
      </h2>
      <div className="list-container">
        <div className="sub-container">
          <h2>Pending List</h2>
          <hr />
          <div className=" list">
            {todoList
              .filter((list_item) => !list_item.isCompleted)
              .map((element) => {
                return (
                  <div className="list-item not-completed">
                    <IoIosCheckboxOutline
                      className="checkbox"
                      onClick={() => {
                        handleUpdate(element.todo_id, !element.isCompleted);
                        fetchData();
                      }}
                    />
                    <li key={element.todo_id}>{element.title}</li>
                    <div className="modify">
                      <FiEdit
                        onClick={() => {
                          setExistingTodo(element);
                          setModalType("update");
                          setIsModalOpen(true);
                        }}
                      />
                      <MdDeleteForever
                        onClick={() => handleDelete(element.todo_id)}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
        <div className="sub-container">
          <h2>Completed List</h2>
          <hr />
          <div className=" list">
            {todoList
              .filter((list_item) => list_item.isCompleted)
              .map((list_item) => {
                return (
                  <div className="completed-list list-item">
                    <IoIosCheckbox
                      className="checkbox"
                      onClick={() => {
                        handleUpdate(list_item.todo_id, !list_item.isCompleted);
                        fetchData();
                      }}
                    />
                    <li key={list_item.todo_id}>{list_item.title}</li>

                    <MdDeleteForever
                      onClick={() => handleDelete(element.todo_id)}
                    />
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
