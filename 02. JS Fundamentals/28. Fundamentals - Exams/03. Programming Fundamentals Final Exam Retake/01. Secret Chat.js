function secretCahat(arr) {

    let secretMessage = arr.shift();
    let index = 0;

    while (arr[index] !== 'Reveal') {

        let [command, ...params] = arr[index].split(':|:');

        if (command === 'InsertSpace') {

            let indx = params[0];
            indx = Number(indx);

            let leftSide = secretMessage.slice(0, indx);
            let rigthSide = secretMessage.slice(indx);

            secretMessage = leftSide + ' ' + rigthSide;

            console.log(secretMessage);

        } else if (command === 'Reverse') {

            let substring = params[0]
            let indx = secretMessage.indexOf(substring);

            if (indx !== -1) {

                secretMessage = secretMessage.split('');
                secretMessage = secretMessage.splice(0, indx).join('');
                substring = substring.split('').reverse().join('');
                secretMessage = secretMessage.concat(substring);
                console.log(secretMessage);

            } else {

                console.log('error');

            }

        } else if (command = 'ChangeAll') {

            let [substring, replacement] = params;

            while (secretMessage.includes(substring)) {

                secretMessage = secretMessage.replace(substring, replacement);

            }

            console.log(secretMessage);

        }

        index++;

    }

    console.log(`You have a new text message: ${secretMessage}`);

}
secretCahat([
    'heVVodar!gniV',
    'ChangeAll:|:V:|:l',
    'Reverse:|:!gnil',
    'InsertSpace:|:5',
    'Reveal']);
secretCahat([
    'Hiware?uiy',
    'ChangeAll:|:i:|:o',
    'Reverse:|:?uoy',
    'Reverse:|:jd',
    'InsertSpace:|:3',
    'InsertSpace:|:7',
    'Reveal']);