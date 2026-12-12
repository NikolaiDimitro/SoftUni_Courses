function numbers(str) {

    str = str.split(' ').map(Number);
    let arr = [];
    let averege = str.reduce((a, b) => a + b, 0) / str.length;

    for (let numb of str) {

        if (numb > averege) {

            arr.push(numb);

        }
    }

    arr.sort((a, b) => b - a);

    if (arr.length > 5) {

        arr = arr.slice(0, 5);

    }

    if (arr.length === 0) {

        console.log('No');

    } else {

        console.log(arr.join(' '));

    }
}
numbers('10 20 30 40 50');
numbers('5 2 3 4 -10 30 40 50 20 50 60 60 51');
numbers('1');
numbers('-1 -2 -3 -4 -5 -6');