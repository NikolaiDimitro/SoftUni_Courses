function mathOperation(f, s, operation) {

    switch (operation) {

        case '+':

            console.log(f + s);
            break;

        case '-':

            console.log(f - s);
            break;

        case '*':

            console.log(f * s);
            break;

        case '/':

            console.log(f / s);
            break;

        case '%':

            console.log(f % s);
            break;

        case '**':

            console.log(Math.pow(f, s));
            break;

    }
}
mathOperation(5, 6, '+');
mathOperation(3, 5.5, '*');