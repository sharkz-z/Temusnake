console.log("input.js loaded")

let inputDirection = { x: 0, y: 0 }
let lastInputDirection = { x: 0, y: 0 }


window.addEventListener('keydown', e => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault()
    }

    switch (e.key) {
        
        case 'ArrowUp':
            if (lastInputDirection.y !== 0) break
            inputDirection = { x: 0, y: -1 }
            break
        case 'ArrowDown':
            if (lastInputDirection.y !== 0) break
            inputDirection = { x: 0, y: 1 } 
            break
        case 'ArrowLeft':
            if (lastInputDirection.x !== 0) break
            inputDirection = { x: -1, y: 0 }
            break
        case 'ArrowRight':
            if (lastInputDirection.x !== 0) break
            inputDirection = { x: 1, y: 0 }
            console.log("Change to", inputDirection)
            break
            
    }
})

export function getInputDirection() {
    lastInputDirection = inputDirection
    return inputDirection
}