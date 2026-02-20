// MyGameService - Wojciech Kieloch 02/2025

import { Player } from "./Player"
import { xoSymbolsField, xoSymbolsResults } from "./xoSymbols"

export class GameInfo {
    fieldsStates: Array<Array<string>> = Array<Array<string>>()
    xPlayer: Player = new Player()
    oPlayer: Player = new Player()
    whoseTurn: string = xoSymbolsField.Circle as string
    result: string = xoSymbolsResults.Undecided as string
}