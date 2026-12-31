function negativePositiveNumbers(arr) {

    let result = [];

    arr.map((x) => x >= 0 ? result.push(x) : result.unshift(x));
    result.map((x) => console.log(x));

}
negativePositiveNumbers([7, -2, 8, 9]);
negativePositiveNumbers([3, -2, 0, -1]);