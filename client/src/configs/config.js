// Use Vite environment variable `VITE_API_BASE_URL` when provided.
// Default to the deployed backend so the client talks to the live server by default.
const DEFAULT_API_BASE_URL = 'https://resume-builder-analyser.onrender.com';

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL).replace(/\/$/, '');
