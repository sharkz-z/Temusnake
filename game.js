import { update as updateSnake, draw as drawSnake, SNAKE_SPEED,
getSnakeHead, snakeIntersection, increaseSpeed, decreaseSpeed } from './snake.js'
import { update as updateFood, draw as drawFood, increaseExpansionRate, decreaseExpansionRate } from'./food.js'
import { outsideGrid } from './grid.js'



let score = 0
let highScore = localStorage.getItem('highScore') || 0

document.getElementById('highScore').textContent =
    `High Score: ${highScore}`


let lastRenderTime = 0
let gameOver = false
const gameboard = document.getElementById('game-board')

function main(currentTime) {
if (gameOver) {
   if(confirm(' You lost. Press ok to restart!')) {
window.location.reload()
   }
   return
}


window.requestAnimationFrame(main)
    const secondsSinceLastRender = (currentTime - lastRenderTime) / 1000
   if (secondsSinceLastRender < 1 / SNAKE_SPEED) { return }



lastRenderTime = currentTime

update()
draw()
}

window.requestAnimationFrame(main)

function update() {
updateSnake()
updateFood()
checkDeath()
}

function draw() {
    gameboard.innerHTML = ''
 drawSnake(gameboard)
 drawFood(gameboard)
}

function checkDeath() {
    gameOver = outsideGrid(getSnakeHead()) || snakeIntersection()
}


document.getElementById("speedButton").addEventListener("click", () => {
    increaseSpeed()
})

document.getElementById("slowButton").addEventListener("click", () => {
    decreaseSpeed()
})


const stars = document.querySelectorAll("#rating button")
const ratingResult = document.getElementById("ratingResult")

stars.forEach((star, index) => {
    star.addEventListener("click", () => {
        ratingResult.textContent = 
            `You rated it ${index + 1} star${index + 1 > 1 ? "s" : ""}!`
    })
})


export function addScore(points) {
    score += points

    let score = 0
let highScore = localStorage.getItem('highScore') || 0

document.getElementById('highScore').textContent =
    `High Score: ${highScore}`

    document.getElementById('score').textContent =
        `Score: ${score}`

    if (score > highScore) {
        highScore = score
        localStorage.setItem('highScore', highScore)
    }

    document.getElementById('highScore').textContent =
        `High Score: ${highScore}`
}

document.getElementById("growthButton").addEventListener("click", () => {
    increaseExpansionRate()
})

document.getElementById("decreaseGrowthButton").addEventListener("click", () => {
    decreaseExpansionRate()
})

document.getElementById("playButton").addEventListener("click", () => {
    document.getElementById("startScreen").style.display = "none"
    document.getElementById("gameContainer").style.display = "block"
})


