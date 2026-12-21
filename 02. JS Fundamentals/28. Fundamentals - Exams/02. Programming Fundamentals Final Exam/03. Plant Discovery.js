function planetDiscovery(arr) {

    let n = Number(arr.shift());
    let obj = {};
    let index = 0;

    for (let i = 0; i < n; i++) {

        let [plant, rarity] = arr.shift().split('<->');

        rarity = Number(rarity);

        if (!obj.hasOwnProperty(plant)) {
            obj[plant] = {
                rarity: rarity,
                rating: 0,
                count: 0
            };
        } else {

            obj[plant].rarity = rarity;

        }
    }

    while (arr[index] !== 'Exhibition') {

        let [command, ...params] = arr[index].split(': ');

        if (command === 'Rate') {

            let [plant, rating] = params[0].split(' - ');
            rating = Number(rating);

            if (!obj.hasOwnProperty(plant)) {

                console.log('error');

            } else {

                obj[plant].rating += rating;
                obj[plant].count++;

            }

        } else if (command === 'Update') {

            let [plant, rarity] = params[0].split(' - ');
            rarity = Number(rarity);

            if (!obj.hasOwnProperty(plant)) {

                console.log('error');

            } else {

                obj[plant].rarity = rarity;

            }

        } else if (command === 'Reset') {

            let plant = params[0];

            if (!obj.hasOwnProperty(plant)) {

                console.log('error');

            } else {

                obj[plant].rating = 0;
                obj[plant].count = 0;

            }
        }

        index++;

    }

    let entries = Object.entries(obj);

    console.log('Plants for the exhibition:');

    for (let plant of entries) {

        let average = plant[1].count === 0 ? 0 : plant[1].rating / plant[1].count;

        console.log(`- ${plant[0]}; Rarity: ${plant[1].rarity}; Rating: ${average.toFixed(2)}`);

    }
}
planetDiscovery(["3",
    "Arnoldii<->4",
    "Woodii<->7",
    "Welwitschia<->2",
    "Rate: Woodii - 10",
    "Rate: Welwitschia - 7",
    "Rate: Arnoldii - 3",
    "Rate: Woodii - 5",
    "Update: Woodii - 5",
    "Reset: Arnoldii",
    "Exhibition"]);
planetDiscovery((["2",
    "Candelabra<->10",
    "Oahu<->10",
    "Rate: Oahu - 7",
    "Rate: Candelabra - 6",
    "Exhibition"]));