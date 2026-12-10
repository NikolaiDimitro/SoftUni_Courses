function arrayModifier(arr) {

    let elements = arr.shift().split(' ').map(Number);
    let index = 0;

    while (arr[index] !== 'end') {

        let [command, a, b] = arr[index].split(' ');

        a = Number(a);
        b = Number(b);

        if (command === 'swap') {

            let first = elements[a];
            let second = elements[b];
            let temp = first;

            elements[a] = second;
            elements[b] = temp;

        } else if (command === 'multiply') {

            let result = elements[a] * elements[b];
            elements[a] = result

        } else {

            for (let i = 0; i < elements.length; i++) {

                elements[i]--;

            }

        }

        index++;

    }

    console.log(elements.join(', '));

}
arrayModifier(['23 -2 321 87 42 90 -123', 'swap 1 3', 'swap 3 6', 'swap 1 0', 'multiply 1 2', 'multiply 2 1', 'decrease', 'end']);
arrayModifier(['1 2 3 4', 'swap 0 1', 'swap 1 2', 'swap 2 3', 'multiply 1 2', 'decrease', 'end']);