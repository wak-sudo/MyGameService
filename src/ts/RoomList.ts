// MyGameService - Wojciech Kieloch 02/2025

import { io } from "socket.io-client";
import { RoomInfo } from "./Room";
import { ErrorCode } from "./ErrorHelpers";
import { getErrorPagePath } from "./ErrorHelpers";

const socket = io("http://localhost:3000/roomList.html");

let roomList : HTMLElement | null = null
let nicknameLabel : HTMLElement | null  = null

let urlParams : URLSearchParams | null = null
let myNick : string = ""

window.addEventListener('load', function () {
    roomList = document.getElementById("room-list");
    nicknameLabel = document.getElementById("nickname-label")
    urlParams = new URLSearchParams(window.location.search);
    let tempNick = urlParams.get('nick')
    if(tempNick == null) myNick = ""
    else myNick = decodeURIComponent(tempNick)
    displayNick()
})

function renderRooms(rooms: RoomInfo[]) {
    if (roomList == null)
        return
    roomList.innerHTML = ""; // Clear previous entries
    rooms.forEach((info: RoomInfo) => {
        const roomDiv = document.createElement("div");
        roomDiv.classList.add("room");
        let playerCount = 2
        if (info.playerTwoNick == "")
            playerCount = 1
        else info.playerTwoNick = "P2: " + info.playerTwoNick
            

        roomDiv.innerHTML =
            `
        <div class="room-container">
            <div>
                <span>Room ID: <span id="room-id${info.id}">${info.id} |</span></span>
                <span><span id="num-players${info.id}">${playerCount}</span>/2 |</span>
                <span id="player-one${info.id}">P1: ${info.playerOneNick} |</span>
                <span id="player-two${info.id}">${info.playerTwoNick}</span>
            </div>
            <button class="join-btn", onclick="roomListClientLib.joinRoom(${info.id})">Join</button>
        </div>
        `;
        roomList?.appendChild(roomDiv);
    })
}


socket.on("Rooms", (obj: RoomInfo[]) => {
    renderRooms(obj)
})

socket.on("Error", (error: ErrorCode) => {
    window.location.href = getErrorPagePath(error)
})

socket.on("Prepared", (roomId: string) => {
    joinRoom(roomId)
})

function displayNick() {
    if (nicknameLabel) {
        if (myNick != undefined)
            nicknameLabel.innerHTML = myNick
        else nicknameLabel.innerHTML = "[blank]"
    }
}

export function joinRoom(roomId: string) {
    window.location.href = 'http://localhost:3000/game.html?nick=' + encodeURIComponent(myNick) + "&&roomId=" + roomId
}

export function joinClicked() {
    const textRoomId = (document.getElementById("text-room-id") as HTMLInputElement).value
    joinRoom(textRoomId)
}

export function refreshList() {
    socket.emit("GetListOfRooms")
}

export function createRoom() {
    socket.emit("PleaseRoom")
}



