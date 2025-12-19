// src/pages/LeaderboardPage.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import LeaderboardTable from "../components/LeaderboardTable";
import { useSearchParams } from "react-router-dom";

export default function LeaderboardPage() {
  const [searchParams] = useSearchParams();

  // Read from query params, or use defaults
  const categoryParam = searchParams.get("category") || "Aptitude";
  const difficultyParam = searchParams.get("difficulty") || "Easy";

  const [category, setCategory] = useState(categoryParam);
  const [difficulty, setDifficulty] = useState(difficultyParam);
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [top] = useState(10);

  useEffect(() => {
    loadLeaderboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, difficulty]);

  const loadLeaderboard = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:8080/api/leaderboard", {
        params: { category, difficulty, top },
      });
      setScores(res.data || []);
    } catch (err) {
      console.error("Failed to load leaderboard", err);
      setScores([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-sky-700">Leaderboard</h1>
          <p className="text-sm text-gray-600">
            Top players by category & difficulty
          </p>
        </div>

        <div className="flex gap-3 items-center">
          <label className="text-sm text-gray-700">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border rounded px-3 py-2"
          >
            <option>Aptitude</option>
            <option>English</option>
            <option>General Knowledge</option>
            <option>Maths</option>
            <option>Science</option>
          </select>

          <label className="text-sm text-gray-700">Difficulty</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="border rounded px-3 py-2"
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          <button
            onClick={loadLeaderboard}
            className="px-4 py-2 bg-teal-600 text-white rounded"
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="card">
        {loading ? (
          <div className="py-10 text-center">Loading leaderboard…</div>
        ) : scores.length === 0 ? (
          <div className="py-10 text-center text-gray-600">
            No scores yet for {category} / {difficulty}.
          </div>
        ) : (
          <LeaderboardTable rows={scores} />
        )}
      </div>
    </div>
  );
}
