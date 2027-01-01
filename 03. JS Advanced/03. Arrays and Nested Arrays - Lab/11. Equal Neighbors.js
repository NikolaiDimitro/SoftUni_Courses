function equalNeighbors(arr) {

    let count = 0;

    for (let row = 0; row < arr.length; row++) {

        let currentRow = arr[row];

        for (let i = 0; i < currentRow.length; i++) {

            let rowValue = currentRow[i];

            if (rowValue === currentRow[i + 1]) {

                count++;

            }

            if (row + 1 < arr.length) {

                for (let nextRow = row + 1; nextRow <= row + 1; nextRow++) {

                    let nextRowValue = arr[nextRow][i];

                    if (rowValue === nextRowValue) {

                        count++;

                    }
                }

            } else {

                continue;

            }
        }
    }


    return count;

}
equalNeighbors([
    ['2', '3', '4', '7', '0'],
    ['4', '0', '5', '3', '4'],
    ['2', '3', '5', '4', '2'],
    ['9', '8', '7', '5', '4']]);
equalNeighbors([
    ['test', 'yes', 'yo', 'ho'],
    ['well', 'done', 'yo', '6'],
    ['not', 'done', 'yet', '5']]);