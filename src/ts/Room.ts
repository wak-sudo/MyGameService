// MyGameService - Wojciech Kieloch 02/2025

import { Lobby } from "./Lobby";
import { xoGame } from "./xoGame";
import { GameInfo } from "./GameInfo";

export class Room {
    lobby : Lobby = new Lobby()
    game : xoGame | undefined = undefined

    createGame()
    {
        if(!this.lobby.isFull())
            return false
        const players = this.lobby.getPlayers()
        this.game = new xoGame(players[0].id, players[1].id)
    }

    gameCanBeStarted()
    {
        return this.lobby.isFull()
    }

    getGameInfo() : GameInfo | undefined
    {
        if(this.game == undefined || !this.lobby.isFull())
            return undefined
        let res = new GameInfo()
        res.fieldsStates = this.game.getFieldsState()
        res.result = this.game.getCurrentResult()
        res.whoseTurn = this.game.getWhoseTurn()
        const playersInLobby = this.lobby.getPlayers()
        const playersInGame = this.game.getPlayers()
        if(playersInGame[0] == playersInLobby[0].id) // 0 is O player
        {
            res.oPlayer = playersInLobby[0]
            res.xPlayer = playersInLobby[1]
        }
        else
        {
            res.oPlayer = playersInLobby[1]
            res.xPlayer = playersInLobby[0]
        }
        return res
    }   
}

export class RoomInfo {
    id : string = ""
    playerOneNick : string = ""
    playerTwoNick : string = ""
}