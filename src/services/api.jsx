
// Get access token from session storage
// Retrieves the access token from sessionStorage.
// This function is kept private because only apiRequest needs it.This  is called encapsulation//
function getToken() {
  return sessionStorage.getItem("accessToken");
}

// Backend base URL
const BASE_URL = import.meta.env.VITE_API_URL;


// Handles API requests, authentication, and common headers.

// Reusable API request function.
// Handles the base URL, authentication token, and common headers.
// Accepts different endpoints and request options for CRUD operations.
export async function apiRequest(endpoint, options = {}) {
  const token = getToken();

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...(options.body && {
        "Content-Type": "application/json"
      }),
      Authorization: `Bearer ${token}`,
      ...options.headers
    }
  });

  return response;
}



// Handles API responses and checks for errors.
export async function handleResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    const error = new Error(
      data.message || "Something went wrong"
    );

    error.status = response.status;

    throw error;
  }

  return data;
}