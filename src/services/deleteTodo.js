export default async function deleteNotTodo(todo_id) {
  try {
    const url = "http://localhost:3002/todo";
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ todo_id: todo_id }),
    });
    return {
      status: response.status,
    };
  } catch (error) {
    console.log(error);
    return {
      status: 500,
      body: "Internal Server Error",
    };
  }
}
