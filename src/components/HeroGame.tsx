"use client";
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from "react";
import { SIZE, newGame, step, turn, type Direction, type Game } from "@/lib/snake";

const KEYS: Record<string, Direction> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  w: "up",
  s: "down",
  a: "left",
  d: "right",
};

const BEST_KEY = "snake-best";

const readBest = () => {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0; // storage can be blocked
  }
};

const MESSAGES: Record<Game["status"], string> = {
  ready: "Click to play",
  playing: "",
  paused: "Paused. Click to continue",
  over: "Game over. Click to play again",
};

/** Snake. Keys are only captured while the board has focus and is in play. */
const HeroGame = () => {
  const [game, setGame] = useState<Game>(newGame);
  const [savedBest, setSavedBest] = useState(0);

  const { status, score, snake, food } = game;
  const best = Math.max(savedBest, score);
  const delay = Math.max(75, 140 - score * 3);

  useEffect(() => {
    if (status !== "playing") return;
    const timer = setInterval(() => setGame(step), delay);
    return () => clearInterval(timer);
  }, [status, delay]);

  useEffect(() => {
    if (status !== "over" || score <= readBest()) return;
    try {
      localStorage.setItem(BEST_KEY, String(score));
    } catch {
      // the best score just won't be remembered
    }
  }, [status, score]);

  const play = () => {
    setSavedBest(Math.max(best, readBest()));
    setGame((current) => ({
      ...(current.status === "over" ? newGame() : current),
      status: "playing",
    }));
  };

  const pause = () =>
    setGame((current) =>
      current.status === "playing" ? { ...current, status: "paused" } : current
    );

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (status !== "playing") {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      play();
      return;
    }
    const direction = KEYS[event.key.length === 1 ? event.key.toLowerCase() : event.key];
    if (direction) {
      event.preventDefault();
      setGame((current) => turn(current, direction));
    } else if (event.key === "Escape" || event.key === " ") {
      event.preventDefault();
      pause();
    }
  };

  // Without a keyboard, clicking or tapping steers towards that side.
  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (status !== "playing") {
      play();
      return;
    }
    const board = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - board.left) / board.width) * SIZE;
    const y = ((event.clientY - board.top) / board.height) * SIZE;
    setGame((current) => {
      const head = current.snake[0];
      const vertical = current.direction === "up" || current.direction === "down";
      if (vertical) return turn(current, x < head.x + 0.5 ? "left" : "right");
      return turn(current, y < head.y + 0.5 ? "up" : "down");
    });
  };

  return (
    <div className="absolute right-6 top-1/2 z-20 hidden w-80 -translate-y-1/2 select-none lg:block xl:right-12">
      <div
        role="button"
        tabIndex={0}
        aria-label="Snake game. Press Enter to play, arrow keys to steer, Escape to pause."
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onBlur={pause}
        className="relative cursor-pointer overflow-hidden rounded-2xl border border-gray-700 bg-[#0c1519] outline-none focus-visible:border-blue-400"
      >
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="block w-full" aria-hidden="true">
          <circle cx={food.x + 0.5} cy={food.y + 0.5} r="0.32" fill="#f8fafc" />
          <polyline
            points={snake.map((part) => `${part.x + 0.5},${part.y + 0.5}`).join(" ")}
            fill="none"
            stroke={status === "over" ? "#475569" : "#60a5fa"}
            strokeWidth="0.72"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {status !== "playing" && (
          <p className="absolute inset-x-0 bottom-8 text-center text-sm font-medium text-white">
            {MESSAGES[status]}
          </p>
        )}
      </div>
      <div className="mt-4 flex justify-between px-2 text-sm text-gray-400">
        <p>{status === "ready" ? "Steer with the arrow keys" : `Score ${score}`}</p>
        {best > 0 && <p>Best {best}</p>}
      </div>
    </div>
  );
};

export default HeroGame;
