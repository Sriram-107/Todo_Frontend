export default async function postTodo(title, description) {
  try {
    const url = "http://localhost:3002/todo";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        description,
      }),
    });
    return {
      status: response.status,
    };
  } catch (error) {
    return {
      status: 500,
      body: "Internal Server Error",
    };
  }
}
