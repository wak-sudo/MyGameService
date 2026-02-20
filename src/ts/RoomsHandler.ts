// MyGameService - Wojciech Kieloch 02/2025

import { Room, RoomInfo } from "./Room";

export class RoomsHandler {
    private rooms : Map<number, Room>
    private freeIds : Set<number>
    private maxRoomCap : number
    constructor(maxRoomCap : number)
    {
        this.rooms = new Map<number, Room>()
        this.freeIds = new Set<number>()
        this.maxRoomCap = maxRoomCap
        this.consFreeIds()
    }

    private consFreeIds() {
        for(let i = 0; i<this.maxRoomCap; i++)
            this.freeIds.add(i)
    }

    getMaxRoomCap()
    {
        return this.maxRoomCap
    }

    getRoomsInfoArray()
    {
        let arrOfInfo : RoomInfo[] = []
        this.rooms.forEach((roomObj, id) => 
        {
            let tempInfo = new RoomInfo()
            tempInfo.id = String(id)
            const players = roomObj.lobby.getPlayers()
            tempInfo.playerOneNick = players[0].nick
            if(roomObj.lobby.isFull())
                tempInfo.playerTwoNick = players[1].nick
            arrOfInfo.push(tempInfo)
        })
        return arrOfInfo
    }

    newRoom()
    {
        if(this.freeIds.size == 0)
            return undefined
        let val = this.freeIds.values().next().value ?? -1
        this.freeIds.delete(val)
        this.rooms.set(val, new Room())
        return val
    }

    freeRoom(roomId : number)
    {
        if(!this.freeIds.has(roomId))
        {
            this.rooms.delete(roomId)
            this.freeIds.add(roomId)
        }
    }

    getRoom(roomId : number)
    {
        return this.rooms.get(roomId)
    }

    setRoom(roomId : number, room : Room)
    {
        if(!this.rooms.has(roomId))
            return false
        this.rooms.set(roomId, room)
        return true
    }
}