const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 15;

let snake = [{ x: 10 * box, y: 10 * box }];
let direction = "RIGHT";

let food = {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
};

let score = 0;
const scoreText = document.getElementById("score");

// Klaviatura (kompyuter)
document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
    if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
});

// Mobil tugma uchun
function setDir(dir) {
    if (
        (dir === "LEFT" && direction !== "RIGHT") ||
        (dir === "RIGHT" && direction !== "LEFT") ||
        (dir === "UP" && direction !== "DOWN") ||
        (dir === "DOWN" && direction !== "UP")
    ) {
        direction = dir;
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Ilon
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0 ? "lime" : "green";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }

    // Ovqat
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "LEFT") headX -= box;
    if (direction === "UP") headY -= box;
    if (direction === "RIGHT") headX += box;
    if (direction === "DOWN") headY += box;

    // Ovqat yeyildi
    if (headX === food.x && headY === food.y) {
        score++;
        scoreText.innerText = "Score: " + score;

        food = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };
    } else {
        snake.pop();
    }

    const newHead = { x: headX, y: headY };

    // Devorga yoki o‘ziga urildi
    if (
        headX < 0 || headY < 0 ||
        headX >= canvas.width || headY >= canvas.height ||
        hitSelf(newHead)
    ) {
        clearInterval(game);
        alert("Game Over 😢  Score: " + score);
    }

    snake.unshift(newHead);
}

function hitSelf(head) {
    for (let part of snake) {
        if (head.x === part.x && head.y === part.y) return true;
    }
    return false;
}

const game = setInterval(draw, 150);
