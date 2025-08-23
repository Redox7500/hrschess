const playingContainer = document.getElementById("playing-div");
const timerContainer = document.getElementById("timer-div");
const whiteTimerLabel = document.getElementById("white-timer-label");
const blackTimerLabel = document.getElementById("black-timer-label");
const whiteTimerDisplay = document.getElementById("white-timer");
const blackTimerDisplay = document.getElementById("black-timer");
const whiteWonButton = document.getElementById("select-white-won");
const outcomeContainer = document.getElementById("outcome-div");
const outcomeSelectionContainer = document.getElementById("outcome-selection-div");
const drawButton = document.getElementById("select-draw");
const blackWonButton = document.getElementById("select-black-won");
const outcomeDisplay = document.getElementById("outcome-display");
const timeControlDisplay = document.getElementById("time-control")
const initialTimeInput = document.getElementById("initial-time-input");
const incrementTimeInput = document.getElementById("increment-time-input");
const inputsContainer = document.getElementById("inputs-div");
const whiteLoginForm = document.getElementById("white-login-form");
const blackLoginForm = document.getElementById("black-login-form");
let initialTime = parseInt(initialTimeInput.value);
let incrementTime = parseInt(incrementTimeInput.value);
let timeDisplayFormat = (initialTime < 3600)? "minutes":"hours";
whiteTimerDisplay.textContent = formatTime(initialTime, timeDisplayFormat);
blackTimerDisplay.textContent = formatTime(initialTime, timeDisplayFormat);
let whiteTimer = initialTime;
let blackTimer = initialTime;
let lastTime;
let timerIntervalId;
let whiteIllegalMoveCount = 0;
let blackIllegalMoveCount = 0;
let whiteUser;
let blackUser;
let whiteRatingBefore;
let blackRatingBefore;
let whiteRatingAfter;
let blackRatingAfter;
let playing = false;
let outcome;

initialTimeInput.addEventListener("input", () => {
    initialTime = parseInt(initialTimeInput.value);
    timeDisplayFormat = (initialTime < 3600)? "minutes":"hours";
    timeControlDisplay.textContent = `${initialTime / 60} | ${incrementTime}`;
    whiteTimer = initialTime;
    blackTimer = initialTime;
});
incrementTimeInput.addEventListener("input", () => {
    incrementTime = parseInt(incrementTimeInput.value);
    timeControlDisplay.textContent = `${initialTime / 60} | ${incrementTime}`;
});
document.addEventListener("keydown", (event) => {
    if (!event.repeat)
    {
        if (event.key == "t")
        {
            whiteTimerLabel.textContent = "redox7500@gmail.com (1200)";
            blackTimerLabel.textContent = "redox7500@gmail.com (1200)";
            whiteTimerDisplay.textContent = "5:00.00";
            blackTimerDisplay.textContent = "5:00.00";
            start();
        }
        if (event.key == " ")
        {
            event.preventDefault();
            if (initialTime > 0 && !playing && whiteUser != undefined && blackUser != undefined)
            {
                start();
            }
            else if (playing == "white")
            {
                whiteTimer += incrementTime;
                playing = "black";
            }
            else
            {
                blackTimer += incrementTime;
                playing = "white";
            }
        }
        else if (event.key == "i")
        {
            if (playing == "white")
            {
                if (whiteIllegalMoveCount == 1)
                {
                    outcome = "black";
                    clearInterval(timerIntervalId);
                }
                whiteIllegalMoveCount++;
                blackTimer += (initialTime + incrementTime * 40 < 600)? 60:120;
            }
            else if (playing == "black")
            {
                if (blackIllegalMoveCount == 1)
                {
                    outcome = "white";
                    clearInterval(timerIntervalId);
                }
                blackIllegalMoveCount++;
                whiteTimer += (initialTime + incrementTime * 40 < 600)? 60:120;
            }
        }
    }
});
whiteWonButton.addEventListener("click", () => {
    confirmOutcome("white");
});
drawButton.addEventListener("click", () => {
    confirmOutcome("draw");
});
blackWonButton.addEventListener("click", () => {
    confirmOutcome("black");
});

function pad(value)
{
    const string = value.toString();
    if (string.includes("."))
    {
        return string.padStart(3 + string.split(".")[1].length, "0");
    }
    return string.padStart(2, "0");
}

function formatTime(time, format)
{
    const hours = pad(Math.floor(time / 3600));
    const minutes = pad(Math.floor((time % 3600) / 60));
    const seconds = pad((time % 60).toFixed(2));
    if (format == "hours")
    {
        return `${hours}:${minutes}:${seconds}`;
    }
    else if (format == "minutes")
    {
        return `${minutes}:${seconds}`;
    }
    else if (format == "seconds")
    {
        return `${seconds}`;
    }
    else
    {
        return "";
    }
}

function confirmUser(side, rating, user)
{
    if (side == "white")
    {
        whiteUser = user;
        whiteRatingBefore = rating;
    }
    else
    {
        blackUser = user;
        blackRatingBefore = rating;
    }
}

function confirmOutcome(outcome)
{
    clearInterval(timerIntervalId);
    outcome = outcome;
    outcomeSelectionContainer.style.display = "none";
    if (outcome == "white")
    {
        outcomeDisplay.textContent = "White wins";
    }
    else if (outcome == "draw")
    {
        outcomeDisplay.textContent = "It was a draw";
    }
    else
    {
        outcomeDisplay.textContent = "Black wins";
    }
    confirmGame(outcome);
}

function start()
{
    inputsContainer.style.display = "none";
    whiteLoginForm.style.display = "none";
    blackLoginForm.style.display = "none";
    playing = "white";
    lastTime = performance.now();
    // whiteTimerLabel.textContent = `${whiteUser.email} (${whiteRatingBefore})`;
    // blackTimerLabel.textContent = `${blackUser.email} (${blackRatingBefore})`;
    // whiteTimerDisplay.textContent = formatTime(initialTime, timeDisplayFormat);
    // blackTimerDisplay.textContent = formatTime(initialTime, timeDisplayFormat);
    playingContainer.style.display = "grid";
    timerIntervalId = setInterval(update, 5);
}

function update()
{
    const currentTime = performance.now();
    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;
    if (playing == "white")
    {
        whiteTimerDisplay.textContent = formatTime(whiteTimer, timeDisplayFormat);
        whiteTimer -= deltaTime;
        if (whiteTimer <= 0)
        {
            confirmOutcome("black")
            whiteTimerDisplay.textContent = formatTime(0, timeDisplayFormat);
        }
    }
    else
    {
        blackTimerDisplay.textContent = formatTime(blackTimer, timeDisplayFormat);
        blackTimer -= deltaTime;
        if (blackTimer <= 0)
        {
            confirmOutcome("white");
            blackTimerDisplay.textContent = formatTime(0, timeDisplayFormat);
        }
    }
}