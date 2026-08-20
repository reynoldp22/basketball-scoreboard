let point1 = 0
let point2 = 0
let time = 90

let timerEl = document.getElementById("timer-el")

let timer = null
let point1El = document.getElementById("point1-el")
let point2El = document.getElementById("point2-el")

point1El.textContent = point1
point2El.textContent = point2

function homePlus1(){
    point1 +=1
    point1El.textContent = point1
}

function homePlus2(){
    point1 +=2
    point1El.textContent = point1
}

function homePlus3(){
    point1 +=3
    point1El.textContent = point1
}

function guestPlus1(){
    point2 +=1
    point2El.textContent = point2
}

function guestPlus2(){
    point2 +=2
    point2El.textContent = point2
}

function guestPlus3(){
    point2 +=3
    point2El.textContent = point2
}

function startTimer(){
    if (timer === null) {

        timer = setInterval(function() {

            time -= 1

            let minutes = Math.floor(time / 60)
            let seconds = time % 60

            if (seconds < 10) {
                seconds = "0" + seconds
            }

            timerEl.textContent = minutes + ":" + seconds

            if (time === 0) {
                clearInterval(timer)
                timer = null
            }

        }, 1000)

    }
}

function stopTimer() {
    clearInterval(timer)
    timer = null
}

function addFoul(team, player){
    let foulEl = document.getElementById(team + "-foul-" + player)
    let currentFouls = Number(foulEl.textContent)
    currentFouls += 1
    foulEl.textContent = currentFouls
}