const Hour = document.querySelector(".One");

const Minute = document.querySelector(".Two");

const Second = document.querySelector(".Three");

function dateDisp() {
    const d = new Date();

    let hourValue = String(d.getHours()).padStart(2, '0');

    let minuteValue = String(d.getMinutes()).padStart(2, '0');

    let secondValue = String(d.getSeconds()).padStart(2, '0');

    Hour.textContent = hourValue;

    Minute.textContent = minuteValue;
    
    Second.textContent = secondValue;
}

setInterval(dateDisp, 500);




