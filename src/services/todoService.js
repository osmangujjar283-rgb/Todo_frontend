// Fetch all todos belonging to the authenticated user
import { apiRequest,handleResponse } from "./api";

// Fetch all todos belonging to the authenticated user
export async function getTodos() {
  const response = await apiRequest("/api/todos", {
    method: "GET"
  });

  return handleResponse(response);
}



///
// Create a new todo for the authenticated user
export async function createTodo(title, priority) {
    const response = await apiRequest("/api/todos", {
        method: "POST",
        body: JSON.stringify({ title, priority })
    });

    return response;
}


//  delete  todo  for  the authenticated user //

export async function deleteTodo(id) {
    const response = await apiRequest(`/api/todos/${id}`, {
        method: "DELETE",
    });
    return response;

}


//  complete  todo  for the authenticated  user//

export async function completeTodo(id) {
    const response = await apiRequest(`/api/todos/${id}/complete`, {
        method: "PATCH",
    });

return response;
    
}


// Update a todo belonging to the authenticated user
export async function editTodo(id, title, priority) {
  const response = await apiRequest(`/api/todos/${id}`, {
    method: "PATCH",
    body: JSON.stringify({
      title: title,
      priority: priority
    })
  });

  return response;
}