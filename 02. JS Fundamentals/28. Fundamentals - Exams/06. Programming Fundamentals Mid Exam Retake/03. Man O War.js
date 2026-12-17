function manOWar(arr) {

    let pirateShipe = arr.shift().split('>').map(Number);
    let warShipe = arr.shift().split('>').map(Number);
    let maxHealth = Number(arr.shift());
    let index = 0;
    let lowHealth = maxHealth * 0.2;

    while (arr[index] !== 'Retire') {

        let [command, ...items] = arr[index].split(' ');

        if (command === 'Fire') {

            let [index, damage] = items.map(Number);

            if (index >= 0 && index < warShipe.length) {

                if (warShipe[index] <= damage) {

                    console.log('You won! The enemy ship has sunken.');
                    return;

                } else {

                    warShipe[index] -= damage;

                }
            }

        } else if (command === 'Defend') {

            let [startIndex, endIndex, damage] = items.map(Number);

            if (startIndex >= 0 && endIndex < pirateShipe.length) {

                for (let i = startIndex; i <= endIndex; i++) {

                    if (pirateShipe[i] <= damage) {

                        console.log('You lost! The pirate ship has sunken.');
                        return;

                    } else {

                        pirateShipe[i] -= damage;

                    }
                }
            }

        } else if (command === 'Repair') {

            let [index, health] = items.map(Number);

            if (index >= 0 && index < pirateShipe.length) {

                if (pirateShipe[index] + health >= maxHealth) {

                    pirateShipe[index] = maxHealth;

                } else {

                    pirateShipe[index] += health;

                }
            }

        } else if (command === 'Status') {

            let count = pirateShipe.filter(section => section < lowHealth).length;
            console.log(`${count} sections need repair.`)

        }

        index++;

    }

    console.log(`Pirate ship status: ${pirateShipe.reduce((a, b) => a + b, 0)}`);
    console.log(`Warship status: ${warShipe.reduce((a, b) => a + b, 0)}`);

}
manOWar((["12>13>11>20>66", "12>22>33>44>55>32>18", "70", "Fire 2 11", "Fire 8 100", "Defend 3 6 11", "Defend 0 3 5", "Repair 1 33", "Status", "Retire"]));
manOWar((["2>3>4>5>2", "6>7>8>9>10>11", "20", "Status", "Fire 2 3", "Defend 0 4 11", "Repair 3 18", "Retire"]));