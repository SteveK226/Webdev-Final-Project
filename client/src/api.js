export const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function request(path, method = "GET", body = null) {
    let headers = { "Content-Type": "application/json" };

    let token = localStorage.getItem("token");
    if (token) {
        headers.Authorization = "Bearer " + token;
    }

    let response = await fetch(API + path, {
        method: method,
        headers: headers,
        body: body ? JSON.stringify(body) : undefined,
    });
    let data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
    }
    return data;
}
