import React, { useEffect, useRef } from "react";

function TetrisGame() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const BLOCK_SIZE = 40;
    const ROWS = 10;
    const COLS = 6;

    const colors = ["red", "blue", "green", "yellow", "purple", "orange"];

    let placedBlocks = [];

    let currentBlock = {
      x: 2,
      y: 0,
      color: colors[Math.floor(Math.random() * colors.length)],
    };

    function spawnNewBlock() {
      currentBlock = {
        x: 2,
        y: 0,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    }

    function drawGrid() {
      ctx.strokeStyle = "#333";

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          ctx.strokeRect(
            c * BLOCK_SIZE,
            r * BLOCK_SIZE,
            BLOCK_SIZE,
            BLOCK_SIZE
          );
        }
      }
    }

    function drawBlocks() {
      // Draw placed blocks
      placedBlocks.forEach((block) => {
        ctx.fillStyle = block.color;

        ctx.fillRect(
          block.x * BLOCK_SIZE,
          block.y * BLOCK_SIZE,
          BLOCK_SIZE,
          BLOCK_SIZE
        );
      });

      // Draw current block
      ctx.fillStyle = currentBlock.color;

      ctx.fillRect(
        currentBlock.x * BLOCK_SIZE,
        currentBlock.y * BLOCK_SIZE,
        BLOCK_SIZE,
        BLOCK_SIZE
      );
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drawGrid();
      drawBlocks();
    }

    function blockBelow() {
      for (let block of placedBlocks) {
        if (
          block.x === currentBlock.x &&
          block.y === currentBlock.y + 1
        ) {
          return true;
        }
      }

      return false;
    }

    function update() {
      const hitBottom = currentBlock.y >= ROWS - 1;
      const hitBlock = blockBelow();

      if (hitBottom || hitBlock) {
        placedBlocks.push({
          x: currentBlock.x,
          y: currentBlock.y,
          color: currentBlock.color,
        });

        spawnNewBlock();

        draw();
        return;
      }

      currentBlock.y++;

      draw();
    }

    function handleKeyDown(e) {
      if (e.key === "ArrowLeft" && currentBlock.x > 0) {
        currentBlock.x--;
      }

      if (e.key === "ArrowRight" && currentBlock.x < COLS - 1) {
        currentBlock.x++;
      }

      if (e.key === "ArrowDown") {
        currentBlock.y++;
      }

      draw();
    }

    // RESET BUTTON
    function resetGame() {
      placedBlocks = [];

      currentBlock = {
        x: 2,
        y: 0,
        color: colors[Math.floor(Math.random() * colors.length)],
      };

      draw();
    }

    // Make reset accessible globally
    window.resetTetris = resetGame;

    draw();

    const gameLoop = setInterval(update, 500);

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearInterval(gameLoop);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={240}
        height={400}
        style={{
          background: "#020617",
          border: "2px solid rgba(255,255,255,0.1)",
          borderRadius: "12px",
        }}
      />

      <button
        onClick={() => window.resetTetris()}
        style={{
          marginTop: "15px",
          width: "100%",
        }}
      >
        Reset Game
      </button>
    </div>
  );
}

export default TetrisGame;