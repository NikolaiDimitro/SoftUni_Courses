function race(arr) {

    let racers = arr.shift().split(', ');

    let patternForName = /[A-Za-z]+/gm;
    let patternForDistance = /\d/gm;

    let index = 0;
    let racersObj = {};

    while (arr[index] !== 'end of race') {

        let current = arr[index];

        let nameOfRacer = current.match(patternForName).join('');
        let distance = current.match(patternForDistance).map(Number).reduce((a, b) => a + b, 0);

        if (racers.includes(nameOfRacer)) {

            if (!racersObj.hasOwnProperty(nameOfRacer)) {

                racersObj[nameOfRacer] = distance;

            } else {

                racersObj[nameOfRacer] += distance;

            }
        }

        index++;

    }

    console.log(Object.entries(racersObj).sort((a, b) => b[1] - a[1]).slice(0, 3).map((x, i) => {
        if (i === 0) return `1st place: ${x[0]}`;
        if (i === 1) return `2nd place: ${x[0]}`;
        if (i === 2) return `3rd place: ${x[0]}`;
    }).join('\n'));

}
race(['George, Peter, Bill, Tom',
    'G4e@55or%6g6!68e!!@ ',
    'R1@!3a$y4456@',
    'B5@i@#123ll',
    'G@e54o$r6ge#',
    '7P%et^#e5346r',
    'T$o553m&6',
    'end of race']
);
race(['Ronald, Bill, Tom, Timmy, Maggie, Michonne',
    'Mi*&^%$ch123o!#$%#nne787) ',
    '%$$B(*&&)i89ll)*&) ',
    'R**(on%^&ald992) ',
    'T(*^^%immy77) ',
    'Ma10**$#g0g0g0i0e',
    'end of race']
);