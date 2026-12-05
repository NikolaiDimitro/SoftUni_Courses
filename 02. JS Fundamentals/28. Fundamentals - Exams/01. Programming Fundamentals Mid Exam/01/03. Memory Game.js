
function memoryGame(arr) {

    let sequence = arr.shift().split(' ');
    let moves = 0;
    let index = 0;

    while (arr[index] !== 'end') {

        let [firstIndex, secondIndex] = arr[index].split(' ').map(Number);

        let currentForFirstIndex = sequence[firstIndex];
        let currentForSecondIndex = sequence[secondIndex];

        if (firstIndex === secondIndex ||
            firstIndex < 0 ||
            secondIndex < 0 ||
            firstIndex >= sequence.length ||
            secondIndex >= sequence.length) {

            let newElement = `-${moves + 1}a`;
            let middleIndex = sequence.length / 2;

            sequence.splice(middleIndex, 0, newElement, newElement);

            console.log('Invalid input! Adding additional elements to the board');

        } else if (currentForFirstIndex === currentForSecondIndex) {

            let first = Math.max(firstIndex, secondIndex);
            let second = Math.min(firstIndex, secondIndex);

            sequence.splice(first, 1);
            sequence.splice(second, 1);

            console.log(`Congrats! You have found matching elements - ${currentForFirstIndex}!`);

        } else {

            console.log('Try again!');

        }

        moves++;
        index++;

        if (sequence.length === 0) {

            console.log(`You have won in ${moves} turns!`);
            return;

        }

        if (arr[index] === 'end') {

            console.log('Sorry you lose :(');
            console.log(sequence.join(' '));
            return;

        }
    }
}
memoryGame(["1 1 2 2 3 3 4 4 5 5", "1 0", "-1 0", "1 0", "1 0", "1 0", "end"]);
memoryGame(["a 2 4 a 2 4", "0 3", "0 2", "0 1", "0 1", "end"]);
memoryGame(["a 2 4 a 2 4", "4 0", "0 2", "0 1", "0 1", "end"]);