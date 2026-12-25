function heroesOfCodeAndLogicVII(arr) {

    let countHeroes = Number(arr.shift());
    let obj = {};
    let index = 0;

    for (let i = 0; i < countHeroes; i++) {

        let [name, hp, mp] = arr.shift().split(' ');

        hp = Number(hp);
        mp = Number(mp);

        obj[name] = {

            hp: hp,
            mp: mp

        }
    }

    while (arr[index] !== 'End') {

        let [command, ...params] = arr[index].split(' - ');

        if (command === 'CastSpell') {

            let [name, neseseryMp, spellName] = params;

            neseseryMp = Number(neseseryMp);

            if (obj[name].mp >= neseseryMp) {

                obj[name].mp -= neseseryMp;
                console.log(`${name} has successfully cast ${spellName} and now has ${obj[name].mp} MP!`);

            } else {

                console.log(`${name} does not have enough MP to cast ${spellName}!`);

            }

        } else if (command === 'TakeDamage') {

            let [name, damage, attacker] = params;
            damage = Number(damage);

            if (obj[name].hp - damage > 0) {

                obj[name].hp -= damage;
                console.log(`${name} was hit for ${damage} HP by ${attacker} and now has ${obj[name].hp} HP left!`);

            } else {

                delete obj[name];
                console.log(`${name} has been killed by ${attacker}!`);

            }

        } else if (command === 'Recharge') {

            let [name, amountMp] = params;

            amountMp = Number(amountMp);

            if (obj[name].mp + amountMp > 200) {

                amountMp = 200 - obj[name].mp;
                obj[name].mp = 200;
                console.log(`${name} recharged for ${amountMp} MP!`);

            } else {

                obj[name].mp += amountMp;
                console.log(`${name} recharged for ${amountMp} MP!`);

            }

        } else if (command === 'Heal') {

            let [name, amountHp] = params;
            amountHp = Number(amountHp);

            if (obj[name].hp + amountHp > 100) {

                amountHp = 100 - obj[name].hp;
                obj[name].hp = 100;
                console.log(`${name} healed for ${amountHp} HP!`);

            } else {

                obj[name].hp += amountHp;
                console.log(`${name} healed for ${amountHp} HP!`);

            }
        }

        index++;

    }

    let entries = Object.entries(obj);

    for (hero of entries) {

        console.log(`${hero[0]}`);
        console.log(`HP: ${hero[1].hp}`);
        console.log(`MP: ${hero[1].mp}`);

    }
}
heroesOfCodeAndLogicVII([
    "2",
    "Solmyr 85 120",
    "Kyrre 99 50",
    "Heal - Solmyr - 10",
    "Recharge - Solmyr - 50",
    "TakeDamage - Kyrre - 66 - Orc",
    "CastSpell - Kyrre - 15 - ViewEarth",
    "End"]);
heroesOfCodeAndLogicVII([
    "4",
    "Adela 90 150",
    "SirMullich 70 40",
    "Ivor 1 111",
    "Tyris 94 61",
    "Heal - SirMullich - 50",
    "Recharge - Adela - 100",
    "CastSpell - Tyris - 1000 - Fireball",
    "TakeDamage - Tyris - 99 - Fireball",
    "TakeDamage - Ivor - 3 - Mosquito",
    "End"]);