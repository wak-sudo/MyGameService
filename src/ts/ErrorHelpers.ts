// MyGameService - Wojciech Kieloch 02/2025

export enum ErrorCode {
    Unknown = 0,
    RoomIsFull = 1,
    NoNick = 2,
    RoomDoesNotExist = 3,
    RoomIdIsNotAnumber = 4,
    RoomsLimit = 5
}

const ErrorMsgMap: Map<ErrorCode, string> = new Map([
    [ErrorCode.Unknown, "Unknown"],
    [ErrorCode.RoomIsFull, "Room is full"],
    [ErrorCode.NoNick, "No nick provided"],
    [ErrorCode.RoomDoesNotExist, "Room does not exist"],
    [ErrorCode.RoomIdIsNotAnumber, "Room id is not a number"],
    [ErrorCode.RoomsLimit, "Rooms limit has been reached"],
])

export function getErrorMsg(code: ErrorCode): string {
    const res = ErrorMsgMap.get(code)
    if (res != undefined)
        return res
    return "Unknown"
}

export function getErrorPagePath(code: ErrorCode) {
    const errorPagePath = "/error.html" + "?code=" + String(code as number)
    return errorPagePath
}