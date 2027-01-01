function biggestElement(arr) {

    let maxNumber = Number.MIN_SAFE_INTEGER;

    for (let i = 0; i < arr.length; i++) {

        let currentArr = arr[i];

        for (let j = 0; j < currentArr.length; j++) {

            let current = Number(currentArr[j]);

            if (current > maxNumber) {

                maxNumber = current;

            }
        }
    }

    return maxNumber;

}
biggestElement([[20, 50, 10], [8, 33, 145]]);
biggestElement([[3, 5, 7, 12], [-1, 4, 33, 2], [8, 3, 0, 4]]);