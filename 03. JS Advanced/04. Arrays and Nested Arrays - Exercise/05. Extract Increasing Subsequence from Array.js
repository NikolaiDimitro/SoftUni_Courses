function extractIncreasingSubsequenceFromArray(arr) {

    let result = arr.reduce((a, b) => {

        if (a.length === 0 || b >= a[a.length - 1]) {

            a.push(b);

        }

        return a;

    }, []);

    return result;

}
extractIncreasingSubsequenceFromArray([1, 3, 8, 4, 10, 12, 3, 2, 24]);
extractIncreasingSubsequenceFromArray([1, 2, 3, 4]);
extractIncreasingSubsequenceFromArray([20, 3, 2, 15, 6, 1]);