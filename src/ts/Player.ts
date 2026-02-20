// MyGameService - Wojciech Kieloch 02/2025

export class Player {
    id : string = ""
    nick : string = ""
    constructor(id? : string, nick? : string)
    {
        if(id != undefined && nick != undefined)
        {
            this.id = id
            this.nick = nick
        }
    }
}