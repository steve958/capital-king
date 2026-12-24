import React, { useEffect, useSyncExternalStore } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { getLanguage, onLanguageChange } from "./i18n/language";
import { ensureSignedIn } from "./utilities/auth";
import Stars from "./components/Stars";
import Home from "./pages/Home";
import Achievements from "./pages/Achievements";
import CustomGame from "./pages/CustomGame";
import DailyChallenge from "./pages/DailyChallenge";
import Game from "./pages/Game";
import HighScores from "./pages/HighScores";
import { useAndroidBackButton } from "./hooks/useAndroidBackButton";

const AppRoutes: React.FC = () => {
  useAndroidBackButton();
  const { pathname } = useLocation();

  return (
    <>
    <Stars />
    {/* The key fades every page in */}
    <div className="page" key={pathname}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/game/:mode?" element={<Game />} />
      <Route path="/daily" element={<DailyChallenge />} />
      <Route path="/achievements" element={<Achievements />} />
      <Route path="/custom" element={<CustomGame />} />
      <Route path="/high-scores" element={<HighScores />} />
    </Routes>
    </div>
    </>
  );
};

const App: React.FC = () => {
  const language = useSyncExternalStore(onLanguageChange, getLanguage);

  useEffect(() => {
    // Sign in early so the scores are ready when needed
    ensureSignedIn().catch((error) => {
      console.error("Error signing in:", error);
    });
  }, []);

  return (
    <Router>
      {/* The key shows every text again when the language changes */}
      <AppRoutes key={language} />
    </Router>
  );
};

export default App;
