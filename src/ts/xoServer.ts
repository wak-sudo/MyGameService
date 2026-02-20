// MyGameService - Wojciech Kieloch 02/2025

import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { join } from 'node:path';
import { ErrorCode, getErrorPagePath } from './ErrorHelpers';
import { RoomsHandler } from './RoomsHandler';
import { Room } from './Room';
import { Player } from './Player';

const app = express();
const server = createServer(app);
const io = new Server(server);

const upperBoundOnRooms = 100
let rooms = new RoomsHandler(upperBoundOnRooms)

function isNumber(str: string) {
    return !isNaN(Number(str))
}

function NickCheck(nick: string | null) {
    if (nick == null || nick as string == "")
        return ErrorCode.NoNick
    return undefined
}

function NickAndRoomIdCheck(roomId: string | null, nick: string | null) {

    const nickRes = NickCheck(nick)
    if (nickRes != undefined)
        return nickRes

    if (roomId == null || !isNumber(roomId as string) || roomId as string == "")
        return ErrorCode.RoomIdIsNotAnumber

    return undefined
}

function checkRoom(roomId: number) {
    let tempRoom = rooms.getRoom(roomId)

    if (tempRoom == undefined) {
        return ErrorCode.RoomDoesNotExist
    }

    if (tempRoom.lobby.isFull()) {
        return ErrorCode.RoomIsFull
    }
    return undefined
}


const gameCheck = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const nick = req.query.nick as string
    const roomIdNumber = Number(req.query.roomId) ?? -1
    const roomId = req.query.roomId as string
    const narResult = NickAndRoomIdCheck(roomId, nick)
    if (narResult != undefined)
        return res.redirect(getErrorPagePath(narResult))
    const checkRoomRes = checkRoom(roomIdNumber)
    if(checkRoomRes != undefined)
        return res.redirect(getErrorPagePath(checkRoomRes))
    next()
};

const middleNickCheck = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const nick = req.query.nick
    if (nick == undefined || nick == "")
        return res.redirect(getErrorPagePath(ErrorCode.NoNick))
    next()
};

// INDEX.HTML

app.get('/index.html', (req: express.Request, res: express.Response) => {
    res.sendFile(join(__dirname, '../html/index.html'));
});

app.get('/', (req: express.Request, res: express.Response) => {
    res.sendFile(join(__dirname, '../html/index.html'));
});


app.get('/index.js', (req: express.Request, res: express.Response) => {
    res.sendFile(join(__dirname, '../src/js/index.js'));
});

// ERROR.HTML

app.get('/errorBundle.js', (req: express.Request, res: express.Response) => {
    res.sendFile(join(__dirname, '../bundles/errorBundle.js'));
});

app.get('/error.html', (req: express.Request, res: express.Response) => {
    res.sendFile(join(__dirname, '../html/error.html'));
});

// ROOMLIST.HTML

app.get('/roomList.html', middleNickCheck, (req: express.Request, res: express.Response) => {
    res.sendFile(join(__dirname, '../html/roomList.html'));
});

app.get('/roomListClientBundle.js', (req: express.Request, res: express.Response) => {
    res.sendFile(join(__dirname, '../bundles/roomListClientBundle.js'));
});

// GAME.HTML

app.get('/game.html', gameCheck, (req: express.Request, res: express.Response) => {
    res.sendFile(join(__dirname, '../html/game.html'));
});

app.get('/gameClientBundle.js', (req: express.Request, res: express.Response) => {
    res.sendFile(join(__dirname, '../bundles/gameClientBundle.js'));
});

server.listen(3000, () => {
    console.log('server running at http://localhost:3000');
});

function discconectPlayer(id: string) {
    const s1 = io.sockets.sockets.get(id)
    if (s1 != undefined) s1.disconnect()
}

const roomListNamespace = io.of("/roomList.html")

roomListNamespace.on("connection", (socket) => {

    roomListNamespace.to(socket.id).emit("Rooms", rooms.getRoomsInfoArray())

    socket.on("GetListOfRooms", () => {
        roomListNamespace.to(socket.id).emit("Rooms", rooms.getRoomsInfoArray())
    })

    socket.on("PleaseRoom", (playerId: string) => {
        // We do not need to check the nick, if it would be invalid, the user wold not access the site.
        const newRoomId = rooms.newRoom()
        if (newRoomId == undefined)
            roomListNamespace.to(socket.id).emit("Error", ErrorCode.RoomsLimit)
        else {
            rooms.setRoom(newRoomId, new Room())
            roomListNamespace.to(socket.id).emit("Prepared", String(newRoomId))
        }
    })

})

const gameNamespace = io.of("/game.html")

gameNamespace.on("connection", (socket) => {
    socket.on("JoinRoom", (roomId: string | null, nick: string | null) => {
        // VERIFICATION STAGE 

        const verRes = NickAndRoomIdCheck(roomId, nick)
        if (verRes != undefined) {
            gameNamespace.to(socket.id).emit("Error", verRes)
            socket.disconnect()
        }

        const properRoomId = Number(roomId as string)
        const properNick = nick as string
        const roomCheckRes = checkRoom(properRoomId)

        if (roomCheckRes != undefined) {
            gameNamespace.to(socket.id).emit("Error", roomCheckRes)
            socket.disconnect()
        }

        // END OF VERIFICATION 

        const playerId = socket.id
        const curPlayer = new Player(playerId, properNick)
        let curRoom = rooms.getRoom(properRoomId) ?? new Room()
        curRoom.lobby.addPlayer(curPlayer)
        console.log('User connected ' + playerId + " to room: " + String(properRoomId));

        if (curRoom.lobby.isFull()) {
            const players = curRoom.lobby.getPlayers()
            curRoom.createGame()
            const gameState = curRoom.getGameInfo()
            gameNamespace.to(players[0].id).emit("gameState", gameState)
            gameNamespace.to(players[1].id).emit("gameState", gameState)
        }

        socket.on('disconnect', () => {
            console.log('User disconnected ' + playerId + " from room: " + String(properRoomId));
            const oppositePlayer = curRoom.lobby.getOppositePlayer(socket.id)
            if (oppositePlayer != undefined && !curRoom.game?.hasEnded()) {
                gameNamespace.to(oppositePlayer.id).emit("playerResigned")
                discconectPlayer(oppositePlayer.id)
                console.log(oppositePlayer.id + " disconected.")
                rooms.freeRoom(properRoomId)
            }
        });

        socket.on("move", (x, y) => {
            // Something strange, investigate later.
            const cond1 = curRoom.lobby.isFull()
            const cond2 = (curRoom.game != undefined)
            const cond3 = (!curRoom.game?.hasEnded())
            const cond4 = curRoom.game?.move(playerId, x, y)
            const fin = cond1 && cond2 && cond3 && cond4

            if (fin) {
                console.log("Player: " + playerId + " selected: " + String(x) + " " + String(y) + " in room: " + String(properRoomId))
                const players = curRoom.lobby.getPlayers()
                const gameState = curRoom.getGameInfo()
                gameNamespace.to(players[0].id).emit("gameState", gameState)
                gameNamespace.to(players[1].id).emit("gameState", gameState)
                if (curRoom.game?.hasEnded()) {
                    console.log(`Game in ${properRoomId} ended.`)
                    discconectPlayer(players[0].id)
                    discconectPlayer(players[1].id)
                    rooms.freeRoom(properRoomId)
                }
            }
        })
    })
})
