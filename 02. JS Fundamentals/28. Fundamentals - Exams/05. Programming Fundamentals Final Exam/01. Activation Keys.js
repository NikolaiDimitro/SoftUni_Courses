function activationKeys(arr) {

    let activationKey = arr.shift();
    let index = 0;

    while (arr[index] !== 'Generate') {

        let [command, ...params] = arr[index].split('>>>');

        if (command === 'Contains') {

            let [substring] = params;

            if (activationKey.includes(substring)) {

                console.log(`${activationKey} contains ${substring}`);

            } else {

                console.log('Substring not found!');

            }

        } else if (command === 'Flip') {

            let [size, startIndex, endIndex] = params;

            startIndex = Number(startIndex);
            endIndex = Number(endIndex);

            let leftSide = activationKey.split('').splice(0, startIndex).join('');
            let rightSide = activationKey.split('').splice(endIndex).join('');
            let middle = activationKey.split('').splice(startIndex, endIndex - startIndex).join('');

            if (size === 'Upper') {

                middle = middle.toUpperCase();

            } else {

                middle = middle.toLowerCase();

            }

            activationKey = leftSide + middle + rightSide;
            console.log(activationKey);


        } else if (command === 'Slice') {

            let [startIndex, endIndex] = params;

            startIndex = Number(startIndex);
            endIndex = Number(endIndex);

            let leftSide = activationKey.split('').splice(0, startIndex).join('');
            let rightSide = activationKey.split('').splice(endIndex).join('');
            activationKey = leftSide + rightSide;

            console.log(activationKey);

        }

        index++;

    }

    console.log(`Your activation key is: ${activationKey}`);

}
activationKeys(["abcdefghijklmnopqrstuvwxyz",
    "Slice>>>2>>>6",
    "Flip>>>Upper>>>3>>>14",
    "Flip>>>Lower>>>5>>>7",
    "Contains>>>def",
    "Contains>>>deF",
    "Generate"]);
activationKeys(["134softsf5ftuni2020rockz42",
    "Slice>>>3>>>7",
    "Contains>>>-rock",
    "Contains>>>-uni-",
    "Contains>>>-rocks",
    "Flip>>>Upper>>>2>>>8",
    "Flip>>>Lower>>>5>>>11",
    "Generate"]);