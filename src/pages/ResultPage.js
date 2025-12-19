import React from "react";
import { useNavigate } from "react-router-dom";

export default function ResultPage({ name, category, difficulty, answers, serverResult, onDone, onShowLeaderboard }) {
  const navigate = useNavigate();
  const userScore = serverResult ? serverResult.score : null;
  const total = serverResult ? serverResult.total : null;

  return (
    <div className="app-container py-12">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-sky-700 mb-4">Quiz Result</h1>

        {userScore == null ? (
          <p className="text-gray-600">Submitting your answers…</p>
        ) : (
          <div className="card mb-6">
            <p className="text-lg text-gray-700">Well done, <strong>{name || "Player"}</strong>!</p>
            <p className="text-3xl font-extrabold mt-4">{userScore} / {total}</p>
            <p className="text-sm text-gray-500 mt-2">Category: {category} • {difficulty}</p>
          </div>
        )}

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => {
              // either use provided handler or navigate directly
              if (onShowLeaderboard) return onShowLeaderboard();
              const cat = encodeURIComponent(category);
              const diff = encodeURIComponent(difficulty);
              navigate(`/leaderboard?category=${cat}&difficulty=${diff}`);
            }}
            className="px-6 py-2 bg-teal-600 text-white rounded"
          >
            View Leaderboard
          </button>

          <button
            onClick={() => {
              if (onDone) onDone();
            }}
            className="px-6 py-2 border rounded"
          >
            Take another quiz
          </button>
        </div>
      </div>
    </div>
  );
}
