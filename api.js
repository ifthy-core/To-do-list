// api.js: talks to the API and nothing else.

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function fetchTodos() {
  const response = await fetch(API_URL);

  // fetch only fails by itself on network problems,
  // so a 404 or 500 reply has to be checked here.
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}
