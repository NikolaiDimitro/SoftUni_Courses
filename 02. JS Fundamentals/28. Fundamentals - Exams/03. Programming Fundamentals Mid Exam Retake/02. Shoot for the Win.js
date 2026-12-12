function shootForTheWin(arr) {

    let targets = arr.shift().split(' ').map(Number);
    let index = 0;
    let countShootTargets = 0;

    while (arr[index] !== 'End') {

        let current = Number(arr[index]);

        if (current >= 0 && current < targets.length && targets[current] !== -1) {

            let shootTarget = targets[current];

            for (let i = 0; i < targets.length; i++) {

                if (i === current || targets[i] === -1) {

                    continue;

                } else {

                    if (targets[i] > shootTarget) {

                        targets[i] -= shootTarget;

                    } else {

                        targets[i] += shootTarget;

                    }
                }
            }

            targets[current] = -1;
            countShootTargets++;

        }

        index++;

    }

    console.log(`Shot targets: ${countShootTargets} -> ${targets.map((x) => x).join(' ')}`);

}
shootForTheWin(["24 50 36 70", "0", "4", "3", "1", "End"]);
shootForTheWin(["30 30 12 60 54 66", "5", "2", "4", "0", "End"]);