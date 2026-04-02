// function get () {
//     alert("hello islam")
// }
// // setTimeout(get,3000)
//  let time = setInterval(get,2000)

//  setInterval(() => {
//     clearInterval(time)
//  }, 10000)

const timer = document. getElementById("timer")
const startBtn = document.getElementById("start")
const stopBtn = document.getElementById("stop")


let seconds = 0;
let minutes = 58;
let hours =23;
let intervalId

function updateTimer () {
    seconds++;
    if(seconds == 60) {
        seconds=0;
        minutes++;
    }
    if(minutes==60) {
        seconds=0
        hours++;
    }
    
    timer.innerHTML=`00:${minutes}:${seconds}`
}
function startTimer () {
    intervalId=setInterval(updateTimer, 1000)
    startBtn.disabled = true;
}
function stopTimer () {
    clearInterval(intervalId)
}
startBtn.onclick = startTimer
