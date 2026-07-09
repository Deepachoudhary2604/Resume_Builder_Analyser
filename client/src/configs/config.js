// Use Vite environment variable `VITE_API_BASE_URL` in development, otherwise default to localhost.
// For production builds, set `VITE_API_BASE_URL` to your deployed backend URL.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
