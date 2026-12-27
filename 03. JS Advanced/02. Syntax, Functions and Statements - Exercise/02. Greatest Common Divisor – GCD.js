function greatestCommonDivisor(n, m) {

    let maxDivisor = 0;

    for (let i = 1; i < n / 2; i++) {

        if (n % i === 0 && m % i === 0) {

            maxDivisor = i;

        }
    }

    console.log(maxDivisor);

}
greatestCommonDivisor(15, 5);
greatestCommonDivisor(2154, 458);