import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ensureSignedIn } from "./utilities/auth";
import Home from "./pages/Home";
import CustomGame from "./pages/CustomGame";
import Game from "./pages/Game";
import HighScores from "./pages/HighScores";
import { useAndroidBackButton } from "./hooks/useAndroidBackButton";

const AppRoutes: React.FC = () => {
  useAndroidBackButton();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/game/:mode?" element={<Game />} />
      <Route path="/custom" element={<CustomGame />} />
      <Route path="/high-scores" element={<HighScores />} />
    </Routes>
  );
};

const App: React.FC = () => {
  useEffect(() => {
    // Sign in early so the scores are ready when needed
    ensureSignedIn().catch((error) => {
      console.error("Error signing in:", error);
    });
  }, []);

  return (
    <Router>
      <AppRoutes />
    </Router>
  );
};

export default App;
