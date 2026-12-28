function timeToWalk(steps, footprintLength, speed) {

    let totalMetres = steps * footprintLength;
    let metresForSecond = (speed * 1000) / 3600;
    let totalSecond = totalMetres / metresForSecond;
    let breaks = Math.floor(totalMetres / 500) * 60;

    let total = Math.round(totalSecond + breaks);

    let hours = Math.floor(total / 3600);
    total -= hours * 3600;

    let minutes = Math.floor(total / 60);
    total -= minutes * 60;

    let seconds = total;

    let formattedHours = String(hours).padStart(2, '0');
    let formattedMinutes = String(minutes).padStart(2, '0');
    let formattedSeconds = String(seconds).padStart(2, '0');

    console.log(`${formattedHours}:${formattedMinutes}:${formattedSeconds}`);

}
timeToWalk(4000, 0.6, 5);
timeToWalk(4000, 0.60, 5);
timeToWalk(2564, 0.70, 5.5);