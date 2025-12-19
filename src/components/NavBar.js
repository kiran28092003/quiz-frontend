import React from "react";

export default function NavBar({ onHome, onLeaderboard, onQuiz, onAbout }) {
  return (
    <header className="bg-white sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-6">
          <button onClick={onHome} className="text-2xl font-extrabold text-teal-600">
            Quiz It
          </button>

          <div className="hidden md:flex gap-4 text-sm text-gray-600">
            <button onClick={onHome} className="hover:underline">Home</button>
            <button onClick={onLeaderboard} className="hover:underline">Leaderboard</button>
            <button onClick={onAbout} className="hover:underline">About</button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/YOUR_USERNAME/YOUR_REPO"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-block px-4 py-2 border rounded-md text-sm hover:bg-teal-50"
          >
            Docs
          </a>

          <button
            onClick={onQuiz}
            className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-md text-sm font-semibold"
          >
            Take a Quiz
          </button>
        </div>
      </div>
    </header>
  );
}
