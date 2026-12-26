"use client";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { cn } from "@/utils/cn";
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

const SWIPE_DISTANCE = 20; // px

const BEST_KEY = "snake-best";

const readBest = () => {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0; // storage can be blocked
  }
};

const MESSAGES: Record<Game["status"], string> = {
  ready: "Tap to play",
  playing: "",
  paused: "Paused. Tap to continue",
  over: "Game over. Tap to play again",
};

/** Snake. Keys and swipes are only captured while the game is in play. */
const HeroGame = () => {
  const [game, setGame] = useState<Game>(newGame);
  const [savedBest, setSavedBest] = useState(0);

  const swipe = useRef({ x: 0, y: 0, moved: false });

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

  const handlePointerDown = (event: PointerEvent) => {
    swipe.current = { x: event.clientX, y: event.clientY, moved: false };
  };

  // Turns as soon as the finger has moved far enough, so one drag can steer
  // several times.
  const handlePointerMove = (event: PointerEvent) => {
    if (event.pointerType === "mouse" || status !== "playing") return;
    const x = event.clientX - swipe.current.x;
    const y = event.clientY - swipe.current.y;
    if (Math.max(Math.abs(x), Math.abs(y)) < SWIPE_DISTANCE) return;
    swipe.current = { x: event.clientX, y: event.clientY, moved: true };
    const horizontal = Math.abs(x) > Math.abs(y);
    const direction = horizontal ? (x > 0 ? "right" : "left") : y > 0 ? "down" : "up";
    setGame((current) => turn(current, direction));
  };

  // Without a keyboard, clicking or tapping steers towards that side.
  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (swipe.current.moved) return; // the end of a swipe, not a tap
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
    <div className="relative z-20 order-last mx-auto mt-14 w-full max-w-80 select-none lg:absolute lg:right-6 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 xl:right-12">
      <div
        role="button"
        tabIndex={0}
        aria-label="Snake game. Press Enter to play, arrow keys or swipes to steer, Escape to pause."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onBlur={pause}
        className={cn(
          "relative cursor-pointer overflow-hidden rounded-2xl border border-gray-700 bg-[#0c1519] outline-none [-webkit-tap-highlight-color:transparent] focus-visible:border-blue-400",
          status === "playing" && "touch-none"
        )}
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
            <span className="lg:hidden">{MESSAGES[status]}</span>
            <span className="hidden lg:inline">
              {MESSAGES[status].replace("Tap", "Click")}
            </span>
          </p>
        )}
      </div>
      <div className="mt-4 flex justify-between px-2 text-sm text-gray-400">
        <p>
          {status === "ready" ? (
            <>
              <span className="lg:hidden">Swipe to steer</span>
              <span className="hidden lg:inline">Steer with the arrow keys</span>
            </>
          ) : (
            `Score ${score}`
          )}
        </p>
        {best > 0 && <p>Best {best}</p>}
      </div>
    </div>
  );
};

export default HeroGame;
