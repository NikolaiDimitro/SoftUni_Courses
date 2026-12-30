function cookingByNumbers(n, c1, c2, c3, c4, c5) {

    n = Number(n);
    let arr = [c1, c2, c3, c4, c5];

    for (let command of arr) {

        if (command === 'chop') {

            n /= 2;
            console.log(n);

        } else if (command === 'dice') {

            n = Math.sqrt(n);
            console.log(n);

        } else if (command === 'spice') {

            n += 1;
            console.log(n);

        } else if (command === 'bake') {

            n *= 3;
            console.log(n);

        } else if (command === 'fillet') {

            n *= 0.8;
            console.log(n);

        }
    }
}
cookingByNumbers('32', 'chop', 'chop', 'chop', 'chop', 'chop');
cookingByNumbers('9', 'dice', 'spice', 'chop', 'bake', 'fillet');