import { onSnake, expandSnake } from "./snake.js"
import { randomGridPosition } from "./grid.js"
 
let score = 0

let highScore = localStorage.getItem("highScore") || 0

let food =  getRandomFoodPosition() 
let EXPANSION_RATE = 1

export function update() {
    if (onSnake(food)) {
        expandSnake(EXPANSION_RATE)

        score++
        document.getElementById('score').textContent =
            `Score: ${score}`
            
        if (score > highScore) {
            highScore = score
            localStorage.setItem("highScore", highScore)
        }

        document.getElementById('highScore').textContent =
            `High Score: ${highScore}`


        food = getRandomFoodPosition()
    }
}

export function draw(gameboard) {

const foodElement = document.createElement('div')
foodElement.style.gridRowStart = food.y
foodElement.style.gridColumnStart = food.x
foodElement.classList.add('food')
gameboard.appendChild(foodElement)
}

function getRandomFoodPosition() {
    let newFoodPosition
    while (newFoodPosition == null || onSnake(newFoodPosition)) {
        newFoodPosition = randomGridPosition()
    }
    return newFoodPosition
}

export function increaseExpansionRate() {
   EXPANSION_RATE += 1

    document.getElementById("growthDisplay").textContent =
        `Growth: ${EXPANSION_RATE}`
}
      
    

        document.getElementById("growthDisplay").textContent =
        `Growth: ${EXPANSION_RATE}`
export function decreaseExpansionRate() {
    if (EXPANSION_RATE > 1) {
        EXPANSION_RATE -= 1
    }

    document.getElementById("growthDisplay").textContent =
        `Growth: ${EXPANSION_RATE}`
}
