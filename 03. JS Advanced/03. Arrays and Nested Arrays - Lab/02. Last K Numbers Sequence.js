function lastKNumbersSequence(n, k) {

    let arr = [1];

    for (let i = 0; i < n - 1; i++) {

        let sum = 0;
        let start = arr.length - k;

        if (start < 0) {

            start = 0;

        }

        for (let j = start; j < arr.length; j++) {

            let current = arr[j];
            sum += current;

        }

        arr.push(sum);

    }

    return arr;

}
lastKNumbersSequence(6, 3);
lastKNumbersSequence(8, 2);