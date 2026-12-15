function muOnline(str) {

    let health = 100;
    let bitcoins = 0;
    let rooms = 0;
    str = str.split('|');

    while (str.length > 0) {

        let [command, value] = str.shift().split(' ');

        value = Number(value);
        rooms++;

        if (command === 'potion') {

            if (health + value > 100) {

                console.log(`You healed for ${100 - health} hp.`)

            } else {

                console.log(`You healed for ${value} hp.`);

            }

            health = Math.min(health + value, 100);
            console.log(`Current health: ${health} hp.`);

        } else if (command === 'chest') {

            bitcoins += value;
            console.log(`You found ${value} bitcoins.`);

        } else {

            health -= value;

            if (health > 0) {

                console.log(`You slayed ${command}.`);

            } else {

                console.log(`You died! Killed by ${command}.`);
                console.log(`Best room: ${rooms}`);
                return;

            }
        }
    }


    console.log(`You've made it!`);
    console.log(`Bitcoins: ${bitcoins}`);
    console.log(`Health: ${health}`);

}
muOnline("rat 10|bat 20|potion 10|rat 10|chest 100|boss 70|chest 1000");
muOnline("cat 10|potion 30|orc 10|chest 10|snake 25|chest 110");