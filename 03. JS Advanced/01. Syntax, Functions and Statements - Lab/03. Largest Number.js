function largestNumber(f, s, t) {

    let largeNumber = Number.MIN_SAFE_INTEGER;
    let arr = [f, s, t].map((x) => {

        if (x > largeNumber) {

            largeNumber = x;

        }
    });

    console.log(`The largest number is ${largeNumber}.`);

}
largestNumber(5, -3, 16);
largestNumber(-3, -5, -22.5);