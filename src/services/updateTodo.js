export default async function updateTodo({
  todo_id,
  isCompleted,
  existingTodo,
}) {
  console.log(existingTodo);

  console.log(todo_id, Number(isCompleted));

  try {
    const url = "http://localhost:3002/todo";
    await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: existingTodo
        ? JSON.stringify({
            todo_id: existingTodo.todo_id,
            title: existingTodo.title,
            description: existingTodo.description,
          })
        : JSON.stringify({
            todo_id: todo_id,
            isCompleted: Number(isCompleted),
          }),
    });
  } catch (error) {
    console.log(error);
    return {
      status: 500,
      body: "Internal Server Error",
    };
  }
}
