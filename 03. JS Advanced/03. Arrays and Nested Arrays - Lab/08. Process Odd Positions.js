function processOddPositions(arr) {

    arr = arr.filter((x, index) => { return index % 2 === 1 })
        .map((x) => x * 2)
        .reverse()
        .join(' ');

    console.log(arr);

}
processOddPositions([10, 15, 20, 25]);
processOddPositions([3, 0, 10, 4, 7, 3]);