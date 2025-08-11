import React, { useEffect, useRef, useState } from "react";

export default function FrogGame() {
  const GAME_DURATION = 12; // seconds
  const MOVE_INTERVAL = 2000; // ms (2 seconds)

  const playAreaRef = useRef(null);
  const moveIntervalRef = useRef(null);
  const countdownRef = useRef(null);

  const [frogPos, setFrogPos] = useState({ left: "50%", top: "50%" });
  const [running, setRunning] = useState(true);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [finished, setFinished] = useState(false);

  function randomPosition() {
    const area = playAreaRef.current;
    if (!area) return { left: "50%", top: "50%" };
    const rect = area.getBoundingClientRect();
    const frogSize = 80;
    const padding = 8;
    const minX = padding;
    const maxX = rect.width - frogSize - padding;
    const minY = padding;
    const maxY = rect.height - frogSize - padding;
    const x = Math.random() * (maxX - minX) + minX;
    const y = Math.random() * (maxY - minY) + minY;
    return { left: `${Math.round(x)}px`, top: `${Math.round(y)}px` };
  }

  useEffect(() => {
    setFrogPos(randomPosition());

    moveIntervalRef.current = setInterval(() => {
      setFrogPos(randomPosition());
    }, MOVE_INTERVAL);

    countdownRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(countdownRef.current);
          clearInterval(moveIntervalRef.current);
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => {
      clearInterval(moveIntervalRef.current);
      clearInterval(countdownRef.current);
    };
  }, []);

  function handleFrogHover() {
    if (!running) return;
    setScore((s) => s + 1);
  }

  function restart() {
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setFinished(false);
    setRunning(true);
    clearInterval(moveIntervalRef.current);
    clearInterval(countdownRef.current);
    setFrogPos(randomPosition());
    moveIntervalRef.current = setInterval(() => {
      setFrogPos(randomPosition());
    }, MOVE_INTERVAL);
    countdownRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(countdownRef.current);
          clearInterval(moveIntervalRef.current);
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  return (
    <div className="p-4 min-h-screen bg-gradient-to-br from-[#8000ff] via-sky-100 to-purple-100 flex flex-col items-center gap-4">
      <h1 className="text-3xl font-extrabold text-green-800 drop-shadow-lg">
        🐸 Qurbaqa O‘yini
      </h1>

      <div className="w-full max-w-3xl flex justify-between items-center bg-silver/80 backdrop-blur-md p-3 rounded-xl shadow-md">
        <div className="flex items-center gap-6 text-lg font-semibold text-green-700">
          <span>🏆 Ball: <span className="text-green-900">{score}</span></span>
          <span>⏳ Vaqt: <span className="text-red-600">{timeLeft}s</span></span>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => {
              if (finished) return;
              setRunning((r) => {
                const next = !r;
                if (!next) {
                  clearInterval(moveIntervalRef.current);
                  clearInterval(countdownRef.current);
                } else {
                  moveIntervalRef.current = setInterval(() => {
                    setFrogPos(randomPosition());
                  }, MOVE_INTERVAL);
                  countdownRef.current = setInterval(() => {
                    setTimeLeft((t) => {
                      if (t <= 1) {
                        clearInterval(countdownRef.current);
                        clearInterval(moveIntervalRef.current);
                        setRunning(false);
                        setFinished(true);
                        return 0;
                      }
                      return t - 1;
                    });
                  }, 1000);
                }
                return next;
              });
            }}
            className="px-4 py-2 rounded-lg bg-[#00ffd0] hover:bg-yellow-500 text-white shadow-md transition"
          >
            {running ? "⏸ Pauza" : "▶ Davom"}
          </button>
          <button
            onClick={restart}
            className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white shadow-md transition"
          >
            🔄 Qayta
          </button>
        </div>
      </div>

      <div
        ref={playAreaRef}
        className="relative w-full max-w-full h-[80vh] bg-gradient-to-tr from-green-50 via-sky-50 to-green-100 border rounded-xl shadow-lg overflow-hidden"
      >
        <div
          onMouseEnter={handleFrogHover}
          title="Qurbaqa — ustiga olib keling"
          style={{ left: frogPos.left, top: frogPos.top }}
          className="absolute w-20 h-20 rounded-full flex items-center justify-center cursor-pointer select-none transition-all duration-300 transform hover:scale-125 hover:rotate-6 shadow-lg"
        >
          <FrogSVG />
        </div>
        <div className="absolute left-3 top-3 text-sm text-gray-500 bg-white/70 px-2 py-1 rounded">
          Har 2s random joyga aylanadi
        </div>
      </div>

      {finished && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-[320px] text-center animate-bounce">
            <div className="text-2xl font-bold text-green-700">🎉 O‘yin tugadi!</div>
            <div className="mt-3 text-lg">Sizning ballaringiz:</div>
            <div className="text-4xl font-extrabold text-green-900">{score}</div>
            <button
              onClick={restart}
              className="mt-4 px-5 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg shadow-md transition"
            >
              🔄 Yana o‘ynash
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FrogSVG() {
  return (
    <svg width="80" height="80" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="30" fill="#16A34A" />
      <circle cx="22" cy="24" r="6" fill="#fff" />
      <circle cx="42" cy="24" r="6" fill="#fff" />
      <circle cx="22" cy="24" r="2" fill="#000" />
      <circle cx="42" cy="24" r="2" fill="#000" />
    </svg>
  );
}
