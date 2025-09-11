let homeScoreEl = document.getElementById("home-score")
let guestScoreEl = document.getElementById("guest-score")

let plusOne = 1
let plusTwo = 2
let plusThree = 3

let homeScore = 0
let guestScore = 0

function homeOne() {
    homeScore += plusOne
    homeScoreEl.textContent = homeScore
}

function homeTwo() {
    homeScore += plusTwo
    homeScoreEl.textContent = homeScore
}

function homeThree() {
    homeScore += plusThree
    homeScoreEl.textContent = homeScore
}

function guestOne() {
    guestScore += plusOne
    guestScoreEl.textContent = guestScore
}

function guestTwo() {
    guestScore += plusTwo
    guestScoreEl.textContent = guestScore
}

function guestThree() {
    guestScore += plusThree
    guestScoreEl.textContent = guestScore
}

function newGame() {
    homeScore = 0
    guestScore = 0
    homeScoreEl.textContent = homeScore
    guestScoreEl.textContent = guestScore
}