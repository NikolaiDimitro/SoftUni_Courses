function imitationGame(arr) {

    let cryptedMessage = arr.shift();
    let index = 0;

    while (arr[index] !== 'Decode') {

        let [command, ...params] = arr[index].split('|');

        if (command === 'Move') {

            let countLetters = Number(params[0]);
            let letters = cryptedMessage.split('').splice(0, countLetters).join('');
            cryptedMessage = cryptedMessage.split('').splice(countLetters).join('').concat(letters);

        } else if (command === 'Insert') {

            let [start, value] = params;

            start = Number(start);
            cryptedMessage = cryptedMessage.split('');
            cryptedMessage.splice(start, 0, value);
            cryptedMessage = cryptedMessage.join('')

        } else if (command === 'ChangeAll') {

            let [substring, replacement] = params;

            for (let letter of cryptedMessage) {

                if (letter === substring) {

                    cryptedMessage = cryptedMessage.replace(substring, replacement);

                }
            }
        }

        index++;

    }

    console.log(`The decrypted message is: ${cryptedMessage}`);

}
imitationGame(['zzHe', 'ChangeAll|z|l', 'Insert|2|o', 'Move|3', 'Decode',]);
imitationGame(['owyouh', 'Move|2', 'Move|3', 'Insert|3|are', 'Insert|9|?', 'Decode',]);