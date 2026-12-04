import React, { useState, useEffect } from 'react';
import './CyberEscape.css';
import LandingPage from './stages/LandingPage';
import MissionBriefing from './stages/MissionBriefing';
import PuzzleCrypto from './stages/PuzzleCrypto';
import PuzzleForensics from './stages/PuzzleForensics';
import PuzzleWebSec from './stages/PuzzleWebSec';
import PuzzleStego from './stages/PuzzleStego';
import PuzzleRevEng from './stages/PuzzleRevEng';
import FinalScreen from './stages/FinalScreen';

export default function CyberEscape() {
  const [stage, setStage] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutes pour les 5 épreuves

  useEffect(() => {
    if (stage < 2 || stage > 6) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [stage]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleReset = () => {
    setStage(0);
    setScore(0);
    setTimeLeft(900);
  };

  const isSplitStage = stage === 5 || stage === 6;

  return (
    <div className="ce-desktop" style={{ justifyContent: 'center' }}>
      <div className="ce-deco-slash-top">///////</div>
      <div className="ce-deco-slash-right">///////</div>

      {/* Fenêtre centrale (s'élargit automatiquement pour l'écran split du terminal) */}
      <div
        className="ce-window"
        style={isSplitStage ? { width: '95%', maxWidth: '880px' } : undefined}
      >
        <div className="ce-window-bar">
          <span>CYBER_ESCAPE_2046.EXE</span>
          <div className="ce-win-controls">
            <button type="button" className="ce-win-btn" title="Réduire">_</button>
            <button type="button" className="ce-win-btn" title="Agrandir">□</button>
            <button type="button" className="ce-win-btn" onClick={handleReset} title="Réinitialiser">X</button>
          </div>
        </div>

        <div className="ce-window-wrapper">
          <div className="ce-window-body">
            <div className="ce-window-header-tag">--- SYSTEM ERROR ---</div>

            {stage >= 2 && stage <= 6 && (
              <div className="ce-hud-bar">
                <span>👾 ÉTAPE: {stage - 1}/5</span>
                <span>⭐ SCORE: {score}/400</span>
                <span className={timeLeft <= 60 ? 'ce-danger' : ''}>
                  ⏳ {formatTime(timeLeft)}
                </span>
              </div>
            )}

            {stage === 0 && <LandingPage onNext={() => setStage(1)} />}
            {stage === 1 && <MissionBriefing onStart={() => setStage(2)} />}
            {stage === 2 && (
              <PuzzleCrypto
                onSolve={() => {
                  setScore((s) => s + 20);
                  setStage(3);
                }}
              />
            )}
            {stage === 3 && (
              <PuzzleForensics
                onSolve={() => {
                  setScore((s) => s + 30);
                  setStage(4);
                }}
              />
            )}
            {stage === 4 && (
              <PuzzleWebSec
                onSolve={() => {
                  setScore((s) => s + 50);
                  setStage(5);
                }}
              />
            )}
            {stage === 5 && (
              <PuzzleStego
                onSolve={() => {
                  setScore((s) => s + 100);
                  setStage(6);
                }}
              />
            )}
            {stage === 6 && (
              <PuzzleRevEng
                onSolve={() => {
                  setScore((s) => s + 200);
                  setStage(7);
                }}
              />
            )}
            {stage === 7 && (
              <FinalScreen score={score} timeLeft={timeLeft} onRestart={handleReset} />
            )}

            <div className="ce-hourglass">⏳</div>
          </div>

          <div className="ce-scrollbar">
            <div className="ce-scroll-arrow">▲</div>
            <div className="ce-scroll-arrow">▼</div>
          </div>
        </div>
      </div>
    </div>
  );
}