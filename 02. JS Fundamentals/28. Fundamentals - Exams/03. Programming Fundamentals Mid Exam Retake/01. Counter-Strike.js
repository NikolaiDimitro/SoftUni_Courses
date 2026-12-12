function counterStrike(arr) {

    let energy = Number(arr.shift());
    let index = 0;
    let countWonBattle = 0;

    while (arr[index] !== 'End of battle') {

        let current = Number(arr[index]);

        if (energy >= current) {

            energy -= current;
            countWonBattle++;

        } else {

            console.log(`Not enough energy! Game ends with ${countWonBattle} won battles and ${energy} energy`);
            return;

        }

        if (countWonBattle % 3 === 0) {

            energy += countWonBattle;

        }

        index++;

    }

    console.log(`Won battles: ${countWonBattle}. Energy left: ${energy}`);

}
counterStrike(["100", "10", "10", "10", "1", "2", "3", "73", "10"]);
counterStrike(["200", "54", "14", "28", "13", "End of battle"]);