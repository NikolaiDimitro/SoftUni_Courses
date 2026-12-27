function squareOfStars(n) {

    let print = '';

    for (let i = 0; i < n; i++) {

        print += '* ';

    }

    for (let i = 0; i < n; i++) {

        console.log(print);

    }
}
// squareOfStars(1);
squareOfStars(2);
// squareOfStars(5);
// squareOfStars(7);