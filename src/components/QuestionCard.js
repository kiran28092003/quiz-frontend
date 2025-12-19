// src/components/QuestionCard.js
import React from "react";
import { motion } from "framer-motion";

export default function QuestionCard({ question, index, selected, onAnswer }) {
  // question: { id, question, options } (matches your backend QuestionResponse)
  const opts = question.options || [];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="card mb-4"
    >
      <div className="flex items-start gap-4">
        <div className="text-sm text-teal-600 font-bold">{index + 1}.</div>
        <div className="flex-1">
          <div className="text-base font-medium mb-3">{question.question}</div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {opts.map((opt, i) => {
              const isSelected = selected === opt;
              return (
                <button
                  key={i}
                  onClick={() => onAnswer(question.id, opt)}
                  className={`text-left px-3 py-2 rounded-lg border transition ${
                    isSelected
                      ? "bg-teal-500 text-white border-teal-500"
                      : "bg-white text-gray-700 border-gray-200 hover:shadow-sm"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
