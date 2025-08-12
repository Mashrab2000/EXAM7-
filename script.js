// function updateClock() {
//     let now = moment();
//     document.getElementById('hours').textContent = now.format('hh');
//     document.getElementById('minutes').textContent = now.format('mm');
//     document.getElementById('seconds').textContent = now.format('ss');
//     document.getElementById('ms').textContent = now.format('A');
// }

// setInterval(updateClock, 1000);
// updateClock();



let hour = document.querySelector("#hours")
let minut = document.querySelector("#minutes")
let secund = document.querySelector("#seconds")

setInterval(() => {
    secund.innerHTML = moment().format("ss");
    minut.innerHTML = moment().format("mm");
    hour.innerHTML = moment().format("hh");
}, 1000)