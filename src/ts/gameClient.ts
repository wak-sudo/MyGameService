// MyGameService - Wojciech Kieloch 02/2025

import { io } from "socket.io-client";
import { GameInfo } from "./GameInfo";
import { ErrorCode, getErrorPagePath } from "./ErrorHelpers";

const socket = io("http://localhost:3000/game.html");

let urlParams: URLSearchParams | null = null
let roomId: string | null = null
let nick: string = ""

window.addEventListener('load', function () {
    urlParams = new URLSearchParams(window.location.search);
    roomId = urlParams.get('roomId');
    let tempNick = urlParams.get('nick');
    if (tempNick == null)
        nick = ""
    else nick = decodeURIComponent(tempNick)
    let roomIdLabel = document.getElementById("roomIdLabel")
    if (roomIdLabel) roomIdLabel.innerHTML = "Room ID: " + String(roomId)
})

socket.on("connect", () => {
    console.log("Connected")
    socket.emit("JoinRoom", roomId, nick)
});

socket.on("playerResigned", () => {
    setResultLabel("You have won! Your opponent resigned.", "green")
    toggleResing()
})

socket.on("Error", (error: ErrorCode) => {
    window.location.href = getErrorPagePath(error)
})

socket.on("gameState", (gameInfo: GameInfo) => {
    let iAmX = (gameInfo.oPlayer.id == socket.id ? false : true)
    let temp = null
    for (let i = 0; i < 9; i++) {
        let el = document.getElementById("sqr" + String(i))
        if (el) el.innerHTML = gameInfo.fieldsStates[i % 3][Math.floor(i / 3)]
    }

    temp = document.getElementById("turnIndicator")
    if (temp) temp.innerHTML = "Whose turn: " + gameInfo.whoseTurn

    temp = document.getElementById("mySign")
    if (temp) temp.innerHTML = "My sign: " + (iAmX ? "X" : "O")

    temp = document.getElementById("opPlayer")
    const oNick = gameInfo.oPlayer.nick
    const xNick = gameInfo.xPlayer.nick
    if (temp) temp.innerHTML = "Opponent: " + (iAmX ? oNick : xNick)

    if (gameInfo.result != "Und") {

        if (gameInfo.result == "Draw")
            setResultLabel("Ended in a draw!", "blue")
        else if (gameInfo.result == "O") {
            if (iAmX)
                setResultLabel("You have lost!", "red")
            else setResultLabel("You have won!", "green")
        }
        else if (gameInfo.result == "X") {
            if (iAmX)
                setResultLabel("You have won!", "green")
            else setResultLabel("You have lost!", "red")
        }

        toggleResing()
    }

})

function toggleResing()
{
    let temp = document.getElementById("resignBtn")
    if(temp) temp.innerHTML = "Exit"
}

export function sendMove(x: number, y: number) {
    socket.emit('move', x, y)
}

function setResultLabel(text: string, color: string) {
    let el = document.getElementById("resultLabel")
    if (el) {
        el.innerHTML = text
        el.style.color = color
    }
}

export function resing() {
    window.location.href = 'http://localhost:3000/roomList.html?nick=' + encodeURIComponent(nick)
}