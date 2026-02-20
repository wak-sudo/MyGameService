// MyGameService - Wojciech Kieloch 02/2025

import { xoSymbolsField, xoSymbolsResults, fieldToResults } from "./xoSymbols"

export class xoGame {
    private fieldsStates: Array<Array<xoSymbolsField>>
    private xPlayer: string = ""
    private oPlayer: string = ""
    private whoseTurn: xoSymbolsField = xoSymbolsField.Circle
    private lastMoveTime: Date = new Date()
    private moveCounter: number = 0
    private gameHasEnded: boolean = false

    constructor(fstPlayerId: string, sndPlayerId: string) {
        this.fieldsStates = Array<Array<xoSymbolsField>>()
        this.initFields()
        this.setRandomSymbols(fstPlayerId, sndPlayerId)
        this.lastMoveTime = new Date()
    }

    idToSymbol(playerId: string) {
        if (playerId == this.xPlayer)
            return xoSymbolsField.Cross
        else if (playerId == this.oPlayer)
            return xoSymbolsField.Circle
        return xoSymbolsField.Empty
    }

    private setRandomSymbols(fstPlayer: string, sndPlayer: string) {
        let coin = Math.round(Math.random())
        if (coin == 1) {
            this.xPlayer = fstPlayer
            this.oPlayer = sndPlayer
        }
        else {
            this.xPlayer = sndPlayer
            this.oPlayer = fstPlayer
        }
    }

    private initFields() {
        for (let i = 0; i < 3; i++) {
            this.fieldsStates.push([xoSymbolsField.Empty, xoSymbolsField.Empty, xoSymbolsField.Empty])
        }
    }

    private gameResults() {
        const sqr = this.fieldsStates
        for (let i = 0; i < 3; i++) {
            if (sqr[i][0] == sqr[i][1] && sqr[i][1] == sqr[i][2] && sqr[i][0] != xoSymbolsField.Empty)
                return fieldToResults(sqr[i][0])
            if (sqr[0][i] == sqr[1][i] && sqr[1][i] == sqr[2][i] && sqr[0][i] != xoSymbolsField.Empty)
                return fieldToResults(sqr[0][i])
        }

        if (sqr[1][1] != xoSymbolsField.Empty) {
            if (sqr[0][0] == sqr[1][1] && sqr[1][1] == sqr[2][2])
                return fieldToResults(sqr[1][1])
            if (sqr[2][0] == sqr[1][1] && sqr[1][1] == sqr[0][2])
                return fieldToResults(sqr[1][1])
        }

        if (sqr.length * sqr.length == this.moveCounter)
            return xoSymbolsResults.Draw

        return xoSymbolsResults.Undecided
    }

    getFieldsState() {
        let arr = []
        for (let i = 0; i < 3; i++) {
            arr.push(["", "", ""])
        }

        for (let i = 0; i < 3; i++)
            for (let j = 0; j < 3; j++)
                arr[j][i] = this.fieldsStates[j][i] as string
        return arr
    }

    getWhoseTurn()
    {
        return this.whoseTurn as string
    }

    getCurrentResult()
    {
        return this.gameResults() as string
    }

    getPlayers()
    {
        return [this.oPlayer, this.xPlayer]
    }

    move(playerId: string, x: number, y: number): boolean {
        const sqrSize = this.fieldsStates.length
        const playerSymbol = this.idToSymbol(playerId)

        if (x < 0 || y < 0 || x >= sqrSize || y >= sqrSize)
            return false
        if (playerSymbol != this.whoseTurn)
            return false
        if (this.fieldsStates[x][y] != xoSymbolsField.Empty)
            return false

        this.fieldsStates[x][y] = playerSymbol
        this.moveCounter += 1
        this.lastMoveTime = new Date()
        if (playerSymbol == xoSymbolsField.Circle)
            this.whoseTurn = xoSymbolsField.Cross
        else this.whoseTurn = xoSymbolsField.Circle

        return true
    }

    isGameOutdated(timeLimitMin: number) {
        const timeDeltaMs = new Date().getTime() - this.lastMoveTime.getTime()
        const seconds = Math.floor(timeDeltaMs / 1000)
        const mins = Math.floor(seconds / 60)
        if (timeLimitMin == mins)
            return true
        else return false
    }

    hasEnded() {
        if (this.gameHasEnded) return true
        this.gameHasEnded = (this.gameResults() != xoSymbolsResults.Undecided)
        return this.gameHasEnded
    }
}
