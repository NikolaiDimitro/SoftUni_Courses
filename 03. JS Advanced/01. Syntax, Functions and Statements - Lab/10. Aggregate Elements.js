function aggregateElements(arr) {

    let str = '';

    console.log(arr.reduce((x, y) => x + y, 0));
    console.log(arr.reduce((x, y) => x + 1 / y, 0));

    for (let numb of arr) {

        str += numb;

    }

    console.log(str);

}
aggregateElements([1, 2, 3]);
aggregateElements([2, 4, 8, 16]);