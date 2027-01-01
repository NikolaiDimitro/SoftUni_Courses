function rotateArray(arr, count) {

    for (let i = 0; i < count; i++) {

        let last = arr.pop();
        arr.unshift(last);

    }

    console.log(arr.join(' '));

}
rotateArray(['1', '2', '3', '4'], 2);
rotateArray(['Banana', 'Orange', 'Coconut', 'Apple'], 15);