function passwordReset(arr) {

    let password = arr.shift();
    let indx = 0;
    let newArr = [];

    while (arr[indx] !== 'Done') {

        let current = arr[indx];

        if (current === 'TakeOdd') {

            password = password.split('')
                .map((x, index) => {

                    if (index % 2 !== 0) {

                        newArr.push(x);

                    }
                });

            newArr = newArr.join('');
            password = newArr;
            console.log(password);


        } else if (current.includes('Cut')) {

            let [command, index, length] = current.split(' ');

            index = Number(index);
            length = Number(length);

            let leftSide = password.slice(0, index);
            let rightSide = password.slice(index + length);

            password = leftSide + rightSide;
            console.log(password);

        } else if (current.includes('Substitute')) {

            let [command, substring, substitute] = current.split(' ');

            if (password.includes(substring)) {

                while (password.includes(substring)) {

                    password = password.replace(substring, substitute);

                }

                console.log(password);

            } else {

                console.log('Nothing to replace!');

            }
        }

        indx++;

    }

    console.log(`Your password is: ${password}`);

}
passwordReset(["Siiceercaroetavm!:?:ahsott.:i:nstupmomceqr",
    "TakeOdd",
    "Cut 15 3",
    "Substitute :: -",
    "Substitute | ^",
    "Done"]);
passwordReset(["up8rgoyg3r1atmlmpiunagt!-irs7!1fgulnnnqy",
    "TakeOdd",
    "Cut 18 2",
    "Substitute ! ***",
    "Substitute ? .!.",
    "Done"]);