function needForSpeedIII(arr) {

    let countCars = Number(arr.shift());
    let index = 0;
    let obj = {};

    for (let i = 0; i < countCars; i++) {
        
        let [car, mileage, fuel] = arr.shift().split('|');

        obj[car] = {

            mileage: Number(mileage),
            fuel: Number(fuel)

        };
    }

    while (arr[index] !== 'Stop') {

        let [command, ...params] = arr[index].split(' : ');

        if (command === 'Drive') {

            let [car, distance, fuel] = params;

            distance = Number(distance);
            fuel = Number(fuel);

            if (obj[car].fuel >= fuel) {

                obj[car].fuel -= fuel;
                obj[car].mileage += distance;

                console.log(`${car} driven for ${distance} kilometers. ${fuel} liters of fuel consumed.`);

                if (obj[car].mileage >= 100000) {

                    console.log(`Time to sell the ${car}!`);
                    delete obj[car];

                }

            } else {

                console.log(`Not enough fuel to make that ride`);

            }

        } else if (command === 'Refuel') {
            let [car, fuel] = params;

            fuel = Number(fuel);

            let different = 75 - obj[car].fuel;

            if (different < fuel) {
                obj[car].fuel = 75;
                fuel = different;
            } else {

                obj[car].fuel += fuel;

            }

            console.log(`${car} refueled with ${fuel} liters`);

        } else if (command === 'Revert') {

            let [car, kilometres] = params;

            kilometres = Number(kilometres);
            obj[car].mileage -= kilometres;

            if (obj[car].mileage < 10000) {

                obj[car].mileage = 10000;

            } else {

                console.log(`${car} mileage decreased by ${kilometres} kilometers`);

            }
        }

        index++;

    }

    let entries = Object.entries(obj);

    for (let car of entries) {

        console.log(`${car[0]} -> Mileage: ${car[1].mileage} kms, Fuel in the tank: ${car[1].fuel} lt.`);

    }
}
needForSpeedIII([
    '3',
    'Audi A6|38000|62',
    'Mercedes CLS|11000|35',
    'Volkswagen Passat CC|45678|5',
    'Drive : Audi A6 : 543 : 47',
    'Drive : Mercedes CLS : 94 : 11',
    'Drive : Volkswagen Passat CC : 69 : 8',
    'Refuel : Audi A6 : 50',
    'Revert : Mercedes CLS : 500',
    'Revert : Audi A6 : 30000',
    'Stop'
]);
needForSpeedIII([
    '4',
    'Lamborghini Veneno|11111|74',
    'Bugatti Veyron|12345|67',
    'Koenigsegg CCXR|67890|12',
    'Aston Martin Valkryie|99900|50',
    'Drive : Koenigsegg CCXR : 382 : 82',
    'Drive : Aston Martin Valkryie : 99 : 23',
    'Drive : Aston Martin Valkryie : 2 : 1',
    'Refuel : Lamborghini Veneno : 40',
    'Revert : Bugatti Veyron : 2000',
    'Stop']);