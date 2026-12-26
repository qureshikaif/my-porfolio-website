export const SIZE = 16;

export type Point = { x: number; y: number };
export type Direction = "up" | "down" | "left" | "right";
export type Game = {
  status: "ready" | "playing" | "paused" | "over";
  snake: Point[]; // head first
  direction: Direction;
  turns: Direction[]; // key presses waiting for the next steps
  food: Point;
  score: number;
};

const MOVES: Record<Direction, Point> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const isSame = (a: Point, b: Point) => a.x === b.x && a.y === b.y;
const isVertical = (d: Direction) => d === "up" || d === "down";

export const newGame = (): Game => ({
  status: "ready",
  snake: [7, 6, 5, 4].map((x) => ({ x, y: 8 })),
  direction: "right",
  turns: [],
  food: { x: 11, y: 8 },
  score: 0,
});

/** Queue a turn. Reversing or repeating the current direction does nothing. */
export const turn = (game: Game, direction: Direction): Game => {
  const last = game.turns[game.turns.length - 1] ?? game.direction;
  if (game.turns.length >= 2 || isVertical(last) === isVertical(direction))
    return game;
  return { ...game, turns: [...game.turns, direction] };
};

const placeFood = (snake: Point[]): Point | null => {
  const free: Point[] = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!snake.some((part) => isSame(part, { x, y }))) free.push({ x, y });
    }
  }
  return free[Math.floor(Math.random() * free.length)] ?? null;
};

/** Move the snake one cell. */
export const step = (game: Game): Game => {
  if (game.status !== "playing") return game;

  const [direction = game.direction, ...turns] = game.turns;
  const move = MOVES[direction];
  const head = { x: game.snake[0].x + move.x, y: game.snake[0].y + move.y };
  const eating = isSame(head, game.food);
  // The tail moves out of the way unless the snake is growing.
  const body = eating ? game.snake : game.snake.slice(0, -1);

  const hitWall = head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE;
  if (hitWall || body.some((part) => isSame(part, head)))
    return { ...game, status: "over" };

  const snake = [head, ...body];
  if (!eating) return { ...game, snake, direction, turns };

  const food = placeFood(snake);
  return {
    ...game,
    snake,
    direction,
    turns,
    food: food ?? game.food,
    score: game.score + 1,
    status: food ? "playing" : "over",
  };
};
