function diagonamSum(arr) {

    let sumOfMainDiagonal = 0;
    let sumOfSecondDiagona = 0;

    for (let i = 0; i < arr.length; i++) {

        sumOfMainDiagonal += arr[i][i];
        sumOfSecondDiagona += arr[i][arr.length - 1 - i];

    }

    console.log(`${sumOfMainDiagonal} ${sumOfSecondDiagona}`);

}
diagonamSum([[20, 40],
[10, 60]]);
diagonamSum([[3, 5, 17],
[-1, 7, 14],
[1, -8, 89]]);