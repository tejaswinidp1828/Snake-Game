
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20;
const total = canvas.width / box;

let snake;
let food;
let direction;
let nextDirection;
let score = 0;
let highScore = 0;
let gameLoop = null;
let running = false;

function createFood() {
  let newFood;

  do {
    newFood = {
      x: Math.floor(Math.random() * total),
      y: Math.floor(Math.random() * total)
    };
  } while (snake.some(part =>
    part.x === newFood.x && part.y === newFood.y
  ));

  food = newFood;
}

function startGame() {
  clearInterval(gameLoop);

  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;

  document.getElementById("score").innerText = "Score: 0";
  document.getElementById("message").innerText = "Game Started!";

  createFood();
  draw();

  gameLoop = setInterval(update, 120);
}

function changeDirection(dir) {
  if (!running) return;

  const opposite = {
    UP: "DOWN",
    DOWN: "UP",
    LEFT: "RIGHT",
    RIGHT: "LEFT"
  };

  if (opposite[direction] !== dir) {
    nextDirection = dir;
  }
}

document.addEventListener("keydown", function(e) {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT",
    w: "UP",
    s: "DOWN",
    a: "LEFT",
    d: "RIGHT"
  };

  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  direction = nextDirection;

  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating =
    head.x === food.x && head.y === food.y;

  const body = eating ? snake : snake.slice(0, -1);

  const hitWall =
    head.x < 0 || head.x >= total ||
    head.y < 0 || head.y >= total;

  const hitSnake = body.some(part =>
    part.x === head.x && part.y === head.y
  );

  if (hitWall || hitSnake) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").innerText =
      "Score: " + score;

    createFood();
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#1b2838";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#00ff88" : "#00bb66";

    ctx.fillRect(
      part.x * box + 1,
      part.y * box + 1,
      box - 2,
      box - 2
    );
  });

  // Food
  ctx.fillStyle = "red";
  ctx.beginPath();
  ctx.arc(
    food.x * box + box / 2,
    food.y * box + box / 2,
    box / 2 - 2,
    0,
    Math.PI * 2
  );
  ctx.fill();
}

function endGame() {
  running = false;
  clearInterval(gameLoop);

  highScore = Math.max(highScore, score);

  document.getElementById("highScore").innerText =
    "Best: " + highScore;

  document.getElementById("message").innerText =
    "💀 GAME OVER! Score: " + score;
}
