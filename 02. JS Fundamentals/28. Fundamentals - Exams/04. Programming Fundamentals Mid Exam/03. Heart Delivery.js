function heartDelivery(arr) {

    let neighborhood = arr.shift().split('@').map(Number);
    let index = 0;
    let position = 0;
    let houseCount = 0;

    while (arr[index] !== 'Love!') {

        let [command, numb] = arr[index].split(' ');

        numb = Number(numb);

        if (position + numb > neighborhood.length - 1) {

            position = 0;

        } else {

            position += numb;

        }

        if (neighborhood[position] === 0) {

            console.log(`Place ${position} already had Valentine's day.`);
            index++;
            continue;

        }

        neighborhood[position] -= 2;

        if (neighborhood[position] <= 0) {

            neighborhood[position] = 0;
            console.log(`Place ${position} has Valentine's day.`)

        }

        index++;

    }

    console.log(`Cupid's last position was ${position}.`);

    for (let house of neighborhood) {

        if (house > 0) {

            houseCount++;

        }
    }

    if (houseCount === 0) {

        console.log(`Mission was successful.`);

    } else {

        console.log(`Cupid has failed ${houseCount} places.`);

    }
}
heartDelivery((["10@10@10@2", "Jump 1", "Jump 2", "Love!"]));
heartDelivery((["2@4@2", "Jump 2", "Jump 2", "Jump 8", "Jump 3", "Jump 1", "Love!"]));