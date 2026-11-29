function netherRealms(input) {
    
    let demons = input.split(/\s*,\s*/);

    let result = [];

    for (let demon of demons) {

        let health = 0;

        for (let char of demon) {

            if (!/[0-9+\-*/.]/.test(char)) {

                health += char.charCodeAt(0);

            }
        }

        let numbers = demon.match(/[+-]?\d+(?:\.\d+)?/g) || [];

        let damage = numbers.reduce((sum, num) => {
            return sum + Number(num);
        }, 0);

        let operators = demon.match(/[*\/]/g) || [];

        for (let operator of operators) {

            if (operator === '*') {

                damage *= 2;

            } else {

                damage /= 2;
                
            }
        }

        result.push({
            name: demon,
            health,
            damage
        });
    }


    result.sort((a, b) => a.name.localeCompare(b.name));

    for (let demon of result) {

        console.log(`${demon.name} - ${demon.health} health, ${demon.damage.toFixed(2)} damage`);
    }
}
netherRealms('M3ph-0.5s-0.5t0.0**');
netherRealms('M3ph1st0**, Azazel');
netherRealms('Gos/ho');