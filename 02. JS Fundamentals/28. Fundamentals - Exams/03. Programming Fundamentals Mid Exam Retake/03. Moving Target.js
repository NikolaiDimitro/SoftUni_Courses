function movingTarget(arr) {

    let targets = arr.shift().split(' ').map(Number);
    let index = 0;

    while (arr[index] !== 'End') {

        let [command, ind, power] = arr[index].split(' ');

        ind = Number(ind);
        power = Number(power);

        if (command === 'Shoot') {

            if (ind >= 0 && ind < targets.length) {

                let value = targets[ind];

                if (value > power) {

                    value -= power;
                    targets[ind] = value;

                } else {

                    targets.splice(ind, 1);

                }
            }

        } else if (command === 'Add') {

            if (ind < 0 || ind >= targets.length) {

                console.log('Invalid placement!');

            } else {

                targets.splice(ind, 0, power);

            }

        } else if (command === 'Strike') {

            let start = ind - power;
            let end = ind + power;

            if (start < 0 || end >= targets.length) {

                console.log('Strike missed!');

            } else {

                targets.splice(start, end - start + 1);

            }
        }

        index++;

    }

    console.log(targets.join('|'));

}
movingTarget(["52 74 23 44 96 110", "Shoot 5 10", "Shoot 1 80", "Strike 2 1", "Add 22 3", "End"]);
movingTarget(["1 2 3 4 5", "Strike 0 1", "End"]);