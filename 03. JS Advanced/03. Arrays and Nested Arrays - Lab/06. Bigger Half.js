function biggerHalf(arr) {

    let newArr = [];
    arr.sort((a, b) => a - b);
    arr.filter((x, index) => index >= Math.floor(arr.length / 2) ? newArr.push(x) : null);

    return newArr;

}
biggerHalf([4, 7, 2, 5]);
biggerHalf([3, 19, 14, 7, 2, 19, 6]);