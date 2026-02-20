// MyGameService - Wojciech Kieloch 02/2025

import { Player } from "./Player"

export class Lobby {
    private playerOne: Player = new Player()
    private playerTwo: Player = new Player()

    isFull() {
        return this.playerOne.id != "" && this.playerTwo.id != ""
    }

    isPlayer(playerId: string) {
        return this.playerOne.id == playerId || this.playerTwo.id == playerId
    }

    getPlayers()
    {
        return [this.playerOne, this.playerTwo]
    }

    rmPlayer(playerId: string) {
        if (this.playerOne.id == playerId)
            this.playerOne = new Player()
        else if (this.playerTwo.id == playerId)
            this.playerTwo = new Player()
    }

    addPlayer(player: Player) {
        if (this.playerOne.id == "")
            this.playerOne = player
        else if (this.playerTwo.id == "")
            this.playerTwo = player
    }

    getOppositePlayer(playerId: string) {
        if (this.playerOne.id == playerId)
            return this.playerTwo
        else if (this.playerTwo.id == playerId)
            return this.playerOne
        return undefined
    }

    clear() {
        this.playerOne = new Player()
        this.playerTwo = new Player()
    }

}