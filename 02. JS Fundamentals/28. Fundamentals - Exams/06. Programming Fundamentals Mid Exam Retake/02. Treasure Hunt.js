function treasureHunt(arr) {

    let treasure = arr.shift().split('|');
    let index = 0;
    let sum = 0;
    let average = 0;

    while (arr[index] !== 'Yohoho!') {

        let [command, ...items] = arr[index].split(' ');

        if (command === 'Loot') {

            items.forEach(item => {

                if (!treasure.includes(item)) { treasure.unshift(item); }
            });

        } else if (command === 'Drop') {

            let inx = Number(items[0]);

            if (inx >= 0 && inx < treasure.length) {

                let item = treasure.splice(inx, 1);
                treasure.push(item[0]);

            }

        } else if (command === 'Steal') {

            let count = Number(items[0]);

            if (count >= treasure.length) {

                count = treasure.length;

            }

            let stolenItems = treasure.splice(treasure.length - count, count);
            console.log(stolenItems.join(', '));

        }

        index++;

    }

    if (treasure.length > 0) {

        treasure.map(item => sum += item.length);
        average = sum / treasure.length;
        console.log(`Average treasure gain: ${average.toFixed(2)} pirate credits.`);

    } else {

        console.log('Failed treasure hunt.');

    }
}
treasureHunt(["Gold|Silver|Bronze|Medallion|Cup", "Loot Wood Gold Coins", "Loot Silver Pistol", "Drop 3", "Steal 3", "Yohoho!"]);
treasureHunt(["Diamonds|Silver|Shotgun|Gold", "Loot Silver Medals Coal", "Drop -1", "Drop 1", "Steal 6", "Yohoho!"]);