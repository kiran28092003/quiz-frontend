import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import QuizePage from "./pages/QuizePage";
import ResultPage from "./pages/ResultPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import AboutPage from "./pages/AboutPage";

function App() {
  const [view, setView] = useState("home");

  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [answersToSubmit, setAnswersToSubmit] = useState([]);
  const [playerName, setPlayerName] = useState("");
  const [serverResult, setServerResult] = useState(null);

  const startQuiz = (cat, diff) => {
    setCategory(cat);
    setDifficulty(diff);
    setView("quiz");
  };

  const finishQuiz = (answers, serverResp, name, cat, diff) => {
    setAnswersToSubmit(answers || []);
    setServerResult(serverResp || null);
    setPlayerName(name || "");
    setCategory(cat);
    setDifficulty(diff);
    setView("result");
  };

  const backHome = () => {
    setView("home");
    setAnswersToSubmit([]);
    setServerResult(null);
    setPlayerName("");
    setCategory("");
    setDifficulty("Easy");
  };

  const pageVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <NavBar
        onHome={() => setView("home")}
        onLeaderboard={() => setView("leaderboard")}
		onQuiz={() => {
		  setCategory("Aptitude");
		  setDifficulty("Easy");
		  setView("quiz");
		}}
        onAbout={() => setView("about")}
      />

      <AnimatePresence mode="wait">
        {view === "home" && (
          <motion.div
            key="home"
            variants={pageVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <HomePage onStart={startQuiz} />
          </motion.div>
        )}

        {view === "quiz" && (
          <motion.div
            key="quiz"
            variants={pageVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <QuizePage
              category={category}
              difficulty={difficulty}
              onFinish={finishQuiz}
            />
          </motion.div>
        )}

        {view === "result" && (
          <motion.div
            key="result"
            variants={pageVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <ResultPage
              name={playerName}
              category={category}
              difficulty={difficulty}
              answers={answersToSubmit}
              serverResult={serverResult}
              onDone={backHome}
              onShowLeaderboard={() => setView("leaderboard")}
            />
          </motion.div>
        )}

        {view === "leaderboard" && (
          <motion.div
            key="leaderboard"
            variants={pageVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <LeaderboardPage
              defaultCategory={category || "Aptitude"}
              defaultDifficulty={difficulty || "Easy"}
            />
          </motion.div>
        )}

        {view === "about" && (
          <motion.div
            key="about"
            variants={pageVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <AboutPage />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
