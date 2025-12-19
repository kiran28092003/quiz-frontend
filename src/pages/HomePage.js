// src/pages/HomePage.js
import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function HomePage({ onStart }) {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    setLoading(true);
    setErr("");
    axios
      .get("http://localhost:8080/api/categories")
      .then((res) => {
        const cats = Array.isArray(res.data) ? res.data.filter(Boolean) : [];
        setCategories(cats);
        if (cats.length > 0) setSelectedCategory((c) => c || cats[0]);
      })
      .catch((e) => {
        console.error("Failed to fetch categories:", e);
        setErr("Could not load categories. Check backend.");
      })
      .finally(() => setLoading(false));
  }, []);

  const startQuiz = () => {
    if (!selectedCategory) {
      alert("Please select a category");
      return;
    }
    onStart && onStart(selectedCategory, difficulty);
  };

  return (
    <div>
      {/* HERO */}
      <section className="bg-gradient-to-r from-teal-600 to-cyan-500 text-white py-14">
        <div className="app-container">
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl md:text-4xl font-extrabold">Sharpen your skills with Quiz It</h1>
            <p className="mt-2 text-teal-100 max-w-2xl">
              Short timed quizzes for competitive exams and general aptitude — instant scoring, randomized
              questions and a leaderboard to track your performance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* MAIN */}
      <main className="app-container -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* left: card */}
          <motion.div
            className="card lg:col-span-2"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-xl font-semibold mb-4">Start a new quiz</h2>

            {loading ? (
              <div className="py-8">Loading categories…</div>
            ) : err ? (
              <div className="text-red-600 py-6">{err}</div>
            ) : categories.length === 0 ? (
              <div className="py-6 text-gray-600">
                No categories found in database. Please insert questions or check the backend.
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-300"
                  >
                    <option value="">-- Choose category --</option>
                    {categories.map((c, i) => (
                      <option key={i} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Difficulty</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full border border-gray-200 rounded px-3 py-2"
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div className="text-sm text-gray-500">
                    {categories.length} categories available
                  </div>

                  <div>
                    <button
                      onClick={startQuiz}
                      className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-md font-semibold shadow"
                    >
                      Start Quiz
                      <span aria-hidden>🚀</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* right: rules / info */}
          <motion.aside
            className="card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3 className="font-semibold text-gray-800 mb-3">Quiz rules</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-2">
              <li>Each quiz contains 5 randomly selected questions.</li>
              <li>Instant scoring shown at the end.</li>
              <li>Top scorers are saved to leaderboard (by category + difficulty).</li>
              <li>Retake quizzes anytime — practice makes perfect.</li>
            </ul>

            <div className="mt-6 text-sm">
              <div className="text-gray-600 mb-2">Need more questions?</div>
              <a className="text-teal-600 underline" href="#admin">Upload questions in MongoDB</a>
            </div>
          </motion.aside>
        </div>

        <div className="site-footer mt-12">
          Built with ❤️ • Good luck and happy learning!
        </div>
      </main>
    </div>
  );
}
