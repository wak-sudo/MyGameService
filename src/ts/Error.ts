// MyGameService - Wojciech Kieloch 02/2025

import { ErrorCode, getErrorMsg } from "./ErrorHelpers";

let code : ErrorCode | null = null

window.addEventListener('load', function () {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');

    let el = document.getElementById("message")
    if (el) {
        if (code != undefined)
            el.innerHTML = getErrorMsg(Number(code));
        else el.innerHTML = getErrorMsg(ErrorCode.Unknown)
    }
})

export function takeBack() {
    const properErroCode = code ?? ErrorCode.Unknown
    if(properErroCode == ErrorCode.NoNick || properErroCode == ErrorCode.Unknown)
        window.location.href = "http://localhost:3000/"
    else window.location.href = document.referrer // this is not 100% proper
}