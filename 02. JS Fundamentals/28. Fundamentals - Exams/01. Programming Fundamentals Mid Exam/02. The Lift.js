function theLift(arr) {

    let query = Number(arr.shift());
    let wagons = arr.shift().split(' ').map(Number);
    let filledWagons = [];

    let maxPeopleInWagon = 4;

    for (let wagon of wagons) {

        if (wagon === maxPeopleInWagon) {

            filledWagons.push(wagon);
            continue;

        }

        if (wagon < maxPeopleInWagon) {

            let difference = maxPeopleInWagon - wagon;

            if (query >= difference) {

                filledWagons.push(maxPeopleInWagon);
                query -= difference;

            } else {

                filledWagons.push(wagon + query);
                query = 0;

            }
        }
    }

    if (query > 0) {

        console.log(`There isn't enough space! ${query} people in a queue!`);
        console.log(filledWagons.join(' '));

    } else if (query === 0 && filledWagons.some(wagon => wagon < 4)) {

        console.log(`The lift has empty spots!`);
        console.log(filledWagons.join(' '));
        return;

    } else {

        console.log(filledWagons.join(' '));

    }
}
theLift(["15", "0 0 0 0 0"]);
theLift(["20", "0 2 0"]);