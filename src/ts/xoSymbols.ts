// MyGameService - Wojciech Kieloch 02/2025

export enum xoSymbolsField {
    Circle = "O",
    Cross = "X",
    Empty = ""
}

export enum xoSymbolsResults {
    Circle = "O",
    Cross = "X",
    Draw = "Draw",
    Undecided = "Und"
}

export function fieldToResults( sym : xoSymbolsField)
{
    if(sym == xoSymbolsField.Circle)
        return xoSymbolsResults.Circle
    else return xoSymbolsResults.Cross
}
