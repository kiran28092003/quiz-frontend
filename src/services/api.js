import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: { "Content-Type": "application/json" }
});

export const getCategories = () => API.get("/categories");

export const getQuestions = (category, difficulty, size = 5) =>
    API.get(`/questions?category=${encodeURIComponent(category)}&difficulty=${encodeURIComponent(difficulty)}&size=${size}`);

export const submitAnswers = (payload) =>
    API.post("/submitAnswers", payload);

export const getLeaderboard = (category, difficulty, top = 5) =>
    API.get(`/leaderboard?category=${encodeURIComponent(category)}&difficulty=${encodeURIComponent(difficulty)}&top=${top}`);
