import React from "react";

export default function AboutPage() {
  return (
    <div className="app-container py-8">
      <h1 className="text-3xl font-bold text-sky-700 mb-4">About Quiz It</h1>
      <p className="text-gray-700 leading-relaxed max-w-2xl">
        Quiz It is a fun and educational quiz app built to sharpen your skills
        through timed questions and instant feedback. You can select categories,
        choose difficulty levels, and compete on the leaderboard!
      </p>

      <div className="mt-6 text-sm text-gray-500">
        Version 1.0.0 — Created for learning and practice.
      </div>
    </div>
  );
}
