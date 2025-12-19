import React, { useEffect, useState } from "react";
import axios from "axios";
import QuestionCard from "../components/QuestionCard";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

export default function QuizePage({ category, difficulty, onFinish }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({}); // { questionId: selectedOption }

  // location is optional fallback if you navigate with state
  const location = useLocation();
  const initialCategory = location.state?.category;
  const initialDifficulty = location.state?.difficulty;

  const cat = category || initialCategory;
  const diff = difficulty || initialDifficulty || "Easy";

  useEffect(() => {
    if (!cat || !diff) {
      setQuestions([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    axios
      .get(
        `http://localhost:8080/api/questions?category=${encodeURIComponent(
          cat
        )}&difficulty=${encodeURIComponent(diff)}&size=5`
      )
      .then((res) => {
        setQuestions(res.data || []);
      })
      .catch((e) => {
        console.error("Failed to load questions", e);
        setQuestions([]);
      })
      .finally(() => setLoading(false));
  }, [cat, diff]);

  const handleAnswer = (qid, option) => {
    setAnswers((prev) => ({ ...prev, [qid]: option }));
  };

  // submit answers - prompt for name then POST to backend and call onFinish
  const handleSubmit = async () => {
    const playerName = prompt("Enter your name for the leaderboard:");
    if (!playerName) {
      alert("Name required");
      return;
    }

    const payload = {
      name: playerName,
      category: cat,
      difficulty: diff,
      answers: questions.map((q) => ({
        questionId: q.id,
        selectedOption: answers[q.id] || ""
      }))
    };

    try {
      const res = await axios.post("http://localhost:8080/api/submitAnswers", payload);
      // res.data expected shape: { score, total, saved, message }
      if (onFinish) {
        onFinish(payload.answers, res.data, payload.name, payload.category, payload.difficulty);
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert("Failed to submit answers. Try again.");
    }
  };

  if (loading) return <div className="p-6">Loading questions…</div>;
  if (!questions || questions.length === 0)
    return <div className="p-6">No questions found for {cat} / {diff}</div>;

  return (
    <div className="app-container p-6">
      <div className="mb-4">
        <h2 className="text-xl font-semibold">{cat} — {diff}</h2>
        <p className="text-sm text-gray-600">Answer all questions and submit when ready.</p>
      </div>

      <AnimatePresence mode="popLayout">
        {questions.map((q, idx) => (
          <QuestionCard
            key={q.id}
            question={q}
            index={idx}
            selected={answers[q.id]}
            onAnswer={handleAnswer}
          />
        ))}
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm text-gray-600">{questions.length} questions</div>
        <div className="flex gap-2">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="px-4 py-2 border rounded text-sm"
          >
            Scroll Top
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-teal-600 text-white rounded font-semibold"
          >
            Submit Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
