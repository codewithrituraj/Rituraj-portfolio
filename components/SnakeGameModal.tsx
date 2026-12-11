"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, X } from "lucide-react";

interface SnakeGameModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Point = { x: number; y: number };
type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

const GRID_SIZE = 18;
const CELL_SIZE = 18;
const CANVAS_SIZE = GRID_SIZE * CELL_SIZE;

function randomFood(snake: Point[]): Point {
  let food: Point;
  do {
    food = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (snake.some((seg) => seg.x === food.x && seg.y === food.y));
  return food;
}

export function SnakeGameModal({ isOpen, onClose }: SnakeGameModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const snakeRef = useRef<Point[]>([
    { x: 9, y: 9 },
    { x: 8, y: 9 },
    { x: 7, y: 9 },
  ]);
  const dirRef = useRef<Direction>("RIGHT");
  const nextDirRef = useRef<Direction>("RIGHT");
  const foodRef = useRef<Point>({ x: 14, y: 9 });
  const gameOverRef = useRef(false);

  const resetGame = useCallback(() => {
    const initialSnake = [
      { x: 9, y: 9 },
      { x: 8, y: 9 },
      { x: 7, y: 9 },
    ];
    snakeRef.current = initialSnake;
    dirRef.current = "RIGHT";
    nextDirRef.current = "RIGHT";
    foodRef.current = randomFood(initialSnake);
    gameOverRef.current = false;
    setScore(0);
    setGameOver(false);
  }, []);

  const changeDirection = useCallback((newDir: Direction) => {
    const cur = dirRef.current;
    if (
      (newDir === "UP" && cur !== "DOWN") ||
      (newDir === "DOWN" && cur !== "UP") ||
      (newDir === "LEFT" && cur !== "RIGHT") ||
      (newDir === "RIGHT" && cur !== "LEFT")
    ) {
      nextDirRef.current = newDir;
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const raf = requestAnimationFrame(() => resetGame());
    return () => cancelAnimationFrame(raf);
  }, [isOpen, resetGame]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          e.preventDefault();
          changeDirection("UP");
          break;
        case "ArrowDown":
        case "s":
        case "S":
          e.preventDefault();
          changeDirection("DOWN");
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          e.preventDefault();
          changeDirection("LEFT");
          break;
        case "ArrowRight":
        case "d":
        case "D":
          e.preventDefault();
          changeDirection("RIGHT");
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, changeDirection]);

  useEffect(() => {
    if (!isOpen) return;

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Dark cyber grid
      ctx.fillStyle = "#06060d";
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, CANVAS_SIZE);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(CANVAS_SIZE, i * CELL_SIZE);
        ctx.stroke();
      }

      // Food (neon blue/cyan glow)
      const food = foodRef.current;
      ctx.save();
      ctx.shadowColor = "#3b82f6";
      ctx.shadowBlur = 12;
      ctx.fillStyle = "#60a5fa";
      ctx.beginPath();
      ctx.arc(
        food.x * CELL_SIZE + CELL_SIZE / 2,
        food.y * CELL_SIZE + CELL_SIZE / 2,
        CELL_SIZE * 0.34,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.restore();

      // Snake (neon violet)
      snakeRef.current.forEach((seg, idx) => {
        ctx.save();
        ctx.shadowColor = "#7c3aed";
        ctx.shadowBlur = idx === 0 ? 12 : 6;
        ctx.fillStyle = idx === 0 ? "#a78bfa" : "#7c3aed";
        ctx.fillRect(
          seg.x * CELL_SIZE + 2,
          seg.y * CELL_SIZE + 2,
          CELL_SIZE - 4,
          CELL_SIZE - 4
        );
        ctx.restore();
      });
    };

    draw();

    const interval = setInterval(() => {
      if (gameOverRef.current) return;

      const snake = [...snakeRef.current];
      const dir = nextDirRef.current;
      dirRef.current = dir;

      const head = { ...snake[0] };
      if (dir === "UP") head.y -= 1;
      if (dir === "DOWN") head.y += 1;
      if (dir === "LEFT") head.x -= 1;
      if (dir === "RIGHT") head.x += 1;

      // Wall or self collision
      const hitWall =
        head.x < 0 ||
        head.x >= GRID_SIZE ||
        head.y < 0 ||
        head.y >= GRID_SIZE;
      const hitSelf = snake.some(
        (seg) => seg.x === head.x && seg.y === head.y
      );

      if (hitWall || hitSelf) {
        gameOverRef.current = true;
        setGameOver(true);
        return;
      }

      snake.unshift(head);

      if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
        setScore((s) => s + 10);
        foodRef.current = randomFood(snake);
      } else {
        snake.pop();
      }

      snakeRef.current = snake;
      draw();
    }, 115);

    return () => clearInterval(interval);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Cyber Snake Game"
            className="w-full max-w-sm overflow-hidden rounded-2xl border border-violet-500/30 bg-[#080812] shadow-[0_0_50px_rgba(124,58,237,0.25)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-violet-400 uppercase">
                  CYBER SNAKE
                </p>
                <p className="font-mono text-[11px] text-gray-400">
                  SCORE: <span className="text-white">{score}</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetGame}
                  aria-label="Restart game"
                  className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-gray-300 transition-colors hover:border-violet-500/50 hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Restart</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close game"
                  className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Canvas */}
            <div className="relative flex justify-center p-4">
              <canvas
                ref={canvasRef}
                width={CANVAS_SIZE}
                height={CANVAS_SIZE}
                className="rounded-xl border border-white/10"
              />

              {gameOver && (
                <div className="absolute inset-4 flex flex-col items-center justify-center rounded-xl bg-black/80 backdrop-blur-sm">
                  <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    Game Over
                  </p>
                  <p className="mt-1 font-mono text-xs text-violet-400">
                    Final Score: {score}
                  </p>
                  <button
                    type="button"
                    onClick={resetGame}
                    className="mt-4 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2 font-mono text-xs text-white uppercase"
                  >
                    Play Again
                  </button>
                </div>
              )}
            </div>

            <div className="border-t border-white/10 px-4 py-2.5 text-center font-mono text-[11px] text-gray-500">
              Use Arrow Keys or WASD · ESC to close
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
