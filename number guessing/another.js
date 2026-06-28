const resetBtn = document.getElementById("resetBtn")
const checkBtn = document.getElementById("checkBtn")
const guessInput = document.getElementById("guessInput")
const message = document.getElementById("message")
const scoreText = document.getElementById("score")


let score = 10;
let randomNumber = Math.floor(Math.random() * 10) + 1
checkBtn.addEventListener("click", () => {
    let input = Number(guessInput.value)
    if (!input) {
        message.innerText = "Add something"
        return
    }
    if (input === randomNumber) {
        message.innerText = "Yeah! You are right and you got 5 points"
        score += 5
        scoreText.innerText = "Score: " + score
        randomNumber = Math.floor(Math.random() * 10) + 1
    } else {
        message.innerText = "You are wrong and got -1 point"
        score--
        scoreText.innerText = "Score: " + score
    }
    if (score === 0) {
        message.innerText = "Game over"
        checkBtn.disabled = true
    }

})

resetBtn.addEventListener("click", () => {
    score = 10;
    scoreText.innerText = "Score: " + score
    checkBtn.disabled = false
    guessInput.value = ""
    message.innerText = "Start guessing..."
    randomNumber = Math.floor(Math.random() * 10) + 1
})