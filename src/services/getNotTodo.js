export default async function getNotTodo(todoDate) {
  console.log(todoDate);

  try {
    const url = `http://localhost:3002/todo?todo_date=${todoDate}`;
    console.log(url);

    const response = await fetch(url);

    const data = await response.json();
    console.log(data);

    return {
      status: response.status,
      body: data,
    };
  } catch (error) {
    console.log(error);
    return {
      status: 500,
      body: "Internal Server Error",
    };
  }
}
