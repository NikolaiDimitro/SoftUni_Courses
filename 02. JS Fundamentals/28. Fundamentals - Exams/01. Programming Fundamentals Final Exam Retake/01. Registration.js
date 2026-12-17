function registration(arr) {

    let registrationName = arr.shift();
    let index = 0;

    while (arr[index] !== 'Registration') {

        let [command, ...params] = arr[index].split(' ');

        if (command === 'Letters') {

            if (params[0] === 'Lower') {

                registrationName = registrationName.toLowerCase();


            } else {

                registrationName = registrationName.toUpperCase();

            }

            console.log(registrationName);

        } else if (command === 'Reverse') {

            let [startIndex, endIndex] = params.map(Number);

            if (startIndex >= 0 && endIndex < registrationName.length) {

                let reverseSubstring = registrationName.slice(startIndex, endIndex + 1).split('').reverse().join('');
                console.log(reverseSubstring);

            }

        } else if (command === 'Substring') {

            if (registrationName.includes(params[0])) {

                let startIndex = registrationName.indexOf(params[0]);

                registrationName = registrationName.substring(0, startIndex) + registrationName.substring(startIndex + params[0].length);
                console.log(registrationName);

            } else {

                console.log(`The username ${registrationName} doesn't contain ${params[0]}.`);

            }

        } else if (command === 'Replace') {

            for (let i = 0; i < registrationName.length; i++) {

                let current = registrationName[i];

                if (current === params[0]) {

                    registrationName = registrationName.replace(registrationName[i], '-');

                }
            }

            console.log(registrationName);

        } else if (command === 'IsValid') {

            if (registrationName.includes(params[0])) {

                console.log('Valid username.');

            } else {

                console.log(`${params[0]} must be contained in your username.`);

            }
        }

        index++;

    }
}
registration(['John', 'Letters Lower', 'Substring SA', 'IsValid @', 'Registration']);
registration(['ThisIsSoftUni', 'Reverse 1 3', 'Replace S', 'Substring hi', 'Registration']);