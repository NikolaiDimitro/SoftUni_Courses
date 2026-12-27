function pirates(arr) {

    let obj = {};
    let index = 0;

    while (arr[0] !== 'Sail') {

        let [city, population, gold] = arr.shift().split('||');

        population = Number(population);
        gold = Number(gold);

        if (!obj.hasOwnProperty(city)) {

            obj[city] = {

                population: population,
                gold: gold

            }

        } else {

            obj[city].population += population;
            obj[city].gold += gold

        }

        index++;

    }

    index = 0;
    arr.shift();

    while (arr[index] !== 'End') {

        let [command, ...params] = arr[index].split('=>');

        if (command === 'Plunder') {

            let [town, population, gold] = params;

            population = Number(population);
            gold = Number(gold);

            if (obj[town].population - population > 0) {

                obj[town].population -= population;

            } else {

                population = obj[town].population;
                obj[town].population = 0;

            }

            if (obj[town].gold - gold > 0) {

                obj[town].gold -= gold;

            } else {

                gold = obj[town].gold;
                obj[town].gold = 0;

            }

            console.log(`${town} plundered! ${gold} gold stolen, ${population} citizens killed.`);

            if (obj[town].population <= 0 || obj[town].gold <= 0) {

                console.log(`${town} has been wiped off the map!`);
                delete obj[town];

            }

        } else if (command === 'Prosper') {

            let [town, gold] = params;

            gold = Number(gold);

            if (gold < 0) {

                console.log('Gold added cannot be a negative number!');

            } else {

                obj[town].gold += gold;
                console.log(`${gold} gold added to the city treasury. ${town} now has ${obj[town].gold} gold.`);

            }
        }

        index++;

    }

    let entries = Object.entries(obj);

    if (entries.length === 0) {

        console.log('Ahoy, Captain! All targets have been plundered and destroyed!');


    } else {

        console.log(`Ahoy, Captain! There are ${entries.length} wealthy settlements to go to:`);

        for (let town of entries) {

            console.log(`${town[0]} -> Population: ${town[1].population} citizens, Gold: ${town[1].gold} kg`);

        }
    }
}
pirates(["Tortuga||345000||1250",
    "Santo Domingo||240000||630",
    "Havana||410000||1100",
    "Sail",
    "Plunder=>Tortuga=>75000=>380",
    "Prosper=>Santo Domingo=>180",
    "End"]);
pirates(["Nassau||95000||1000",
    "San Juan||930000||1250",
    "Campeche||270000||690",
    "Port Royal||320000||1000",
    "Port Royal||100000||2000",
    "Sail",
    "Prosper=>Port Royal=>-200",
    "Plunder=>Nassau=>94000=>750",
    "Plunder=>Nassau=>1000=>150",
    "Plunder=>Campeche=>150000=>690",
    "End"]);