let count = 0;
let time = 10;
let gameStarted = false;

function countClick() {
    if (!gameStarted) {
        startGame();
        gameStarted = true;
    }

    if (time > 0) {
        count++;
        document.getElementById("count").innerText = count;
    }
}

function startGame() {
    let timer = setInterval(function() {
        time--;
        document.getElementById("time").innerText = "Time: " + time;

        if (time == 0) {
            clearInterval(timer);
            document.getElementById("result").innerText = "Game Over! Your score: " + count;
        }
    }, 1000);
}