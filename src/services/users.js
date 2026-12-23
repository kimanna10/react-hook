export async function getUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  // [200-299]
  if (!response.ok) {
    throw new Error("Не получилось вытащить пользователей!");
  }
  const data = await response.json();
  return data;
}

const users = [{}, {}];
