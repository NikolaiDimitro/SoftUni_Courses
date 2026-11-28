function starEnigma(arr) {

    let countMesage = arr.shift();

    let patternForLetters = /[STARstar+]/g;
    let patternForMessage = /@(?<name>[A-Za-z]+)[^@\-!:>]*:(?<population>[0-9]+)[^@\-!:>]*!(?<typeAttack>[AD])![^@\-!:>]*->(?<soldier>\d+)/;

    let decryptedMessage = '';
    let attackedPlanet = [];
    let destroyedPlanet = [];

    for (let i = 0; i < countMesage; i++) {

        let current = arr[i];
        let count = (current.match(patternForLetters) || []).length;

        for (let symbol of current) {

            let decryptedSymbol = String.fromCharCode(symbol.charCodeAt(0) - count);
            decryptedMessage += decryptedSymbol;

        }

        let exec = patternForMessage.exec(decryptedMessage);

        if (exec) {

            if (exec.groups.typeAttack === 'A') {

                attackedPlanet.push(exec.groups.name);

            } else if (exec.groups.typeAttack === 'D') {

                destroyedPlanet.push(exec.groups.name);

            }
        }

        decryptedMessage = '';

    }

    attackedPlanet.sort((a, b) => a.localeCompare(b));
    destroyedPlanet.sort((a, b) => a.localeCompare(b));

    console.log(`Attacked planets: ${attackedPlanet.length}`);

    if (attackedPlanet.length > 0) {

        attackedPlanet.map(planet => console.log(`-> ${planet}`));

    }

    console.log(`Destroyed planets: ${destroyedPlanet.length}`);

    if (destroyedPlanet.length > 0) {

        destroyedPlanet.map(planet => console.log(`-> ${planet}`));

    }
}
starEnigma(['2',
    'STCDoghudd4=63333$D$0A53333',
    'EHfsytsnhf?8555&I&2C9555SR']
);
starEnigma(['3',
    "tt(''DGsvywgerx>6444444444%H%1B9444",
    'GQhrr|A977777(H(TTTT',
    'EHfsytsnhf?8555&I&2C9555SR']
);